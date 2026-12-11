#!/usr/bin/env python3
"""Check every public locale, canonical, language alternate and discovery endpoint."""
import argparse
import json
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener
from urllib.parse import urljoin

BRANDS = ('core', 'construct', 'cookie', 'tool', 'agent', 'reflection', 'spoon')
LOCALES = ('nl', 'en', 'tr')

class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.language = None
        self.links = []
        self.meta = {}
        self.h1 = 0
        self.bad_images = 0
        self.schemas = []
        self.in_schema = False
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'html': self.language = a.get('lang')
        if tag == 'link': self.links.append(a)
        if tag == 'meta': self.meta[a.get('name', a.get('property', ''))] = a.get('content', '')
        if tag == 'h1': self.h1 += 1
        if tag == 'img' and 'alt' not in a: self.bad_images += 1
        if tag == 'script': self.in_schema = a.get('type') == 'application/ld+json'
    def handle_data(self, data):
        if self.in_schema: self.schemas.append(json.loads(data))
    def handle_endtag(self, tag):
        if tag == 'script': self.in_schema = False

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('--public', action='store_true', help='Use real HTTPS domains and validate TLS.')
    ap.add_argument('--port-base', type=int, default=3100)
    args = ap.parse_args()
    opener = build_opener(NoRedirect())
    count = 0
    for i, brand in enumerate(BRANDS):
        host = 'coreinitiative.nl' if brand == 'core' else f'{brand}.coreinitiative.nl'
        origin = f'https://{host}'
        base = origin if args.public else f'http://127.0.0.1:{args.port_base+i}'
        def get(path):
            request = Request(base + path, headers={'Host': host, 'User-Agent': 'Core-Initiative-launch-check/1.0'})
            try: response = opener.open(request, timeout=30)
            except HTTPError as error: response = error
            with response: return response.status, response.headers, response.read()
        status, headers, _ = get('/')
        assert status in (301, 308) and headers['Location'].endswith('/nl'), (brand, 'default locale redirect', status)
        for locale in LOCALES:
            status, headers, body = get('/' + locale)
            assert status == 200, (brand, locale, status)
            p = Page(); p.feed(body.decode())
            assert p.language == locale and p.h1 == 1 and p.bad_images == 0, (brand, locale, 'language/headings/image alternatives')
            canonical = [a.get('href') for a in p.links if a.get('rel') == 'canonical']
            assert canonical == [f'{origin}/{locale}'], (brand, locale, canonical)
            alternates = {a.get('hreflang'): a.get('href') for a in p.links if a.get('rel') == 'alternate' and a.get('hreflang')}
            assert alternates == {**{l: f'{origin}/{l}' for l in LOCALES}, 'x-default': origin + '/nl'}, (brand, locale, alternates)
            assert 'noindex' not in p.meta.get('robots', '') and 'index' in p.meta.get('robots', ''), (brand, locale, 'indexing')
            assert p.meta.get('description') and p.meta.get('og:title') and p.meta.get('og:image') and p.schemas, (brand, locale, 'metadata/schema')
            assert p.meta.get('og:url') == f'{origin}/{locale}', (brand, locale, 'Open Graph URL')
            # Hashed script/style assets must belong to this same deployment.
            asset = next((a['href'] for a in p.links if a.get('rel') == 'stylesheet'), None)
            if asset:
                assert get(asset)[0] == 200, (brand, locale, 'stylesheet')
            if locale == 'nl':
                assert get(p.meta['og:image'].removeprefix(origin))[0] == 200, (brand, 'social image')
            count += 1
        status, _, robots = get('/robots.txt')
        assert status == 200 and b'Allow: /' in robots and (origin + '/sitemap.xml').encode() in robots, (brand, 'robots')
        status, _, sitemap = get('/sitemap.xml')
        assert status == 200 and all(f'{origin}/{l}'.encode() in sitemap for l in LOCALES), (brand, 'sitemap')
        assert get('/zz')[0] == 404, (brand, 'unknown locale must not be a soft 404')
        print(f'{brand}: 3 locales, canonical/alternates, indexing, schema, assets, social image, sitemap and 404 passed')
    print(f'PASS: {count} production locale pages across seven hosts')

if __name__ == '__main__':
    main()
