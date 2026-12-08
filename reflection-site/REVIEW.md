# Reflection engineering review

Reviewed on 8 December 2026. Scope: the multilingual Reflection frontend, its landscape/ranking scenes, example views, water footer, local contact preview and metadata. No mail backend or production hosting was introduced.

## Findings corrected

- Bodoni hairlines and secondary copy could look faint. Display type now uses a stronger weight and a fixed text optical size; body copy and muted text have more weight/contrast.
- The atelier signature could lose contrast over the moving photograph. A small pale surface gives its dark text a conservative contrast of approximately 11:1 even against a black underlying pixel. Readable and higher-contrast layouts use light lettering on their dark surface instead.
- At 320 CSS pixels, longer localized search-result copy and the explanatory caption extended below the clipped stage. The narrow composition now reserves enough height and adjusts the sticky offset so its bottom remains reachable.
- Enlarged/readable layouts now omit the faint decorative background word, which otherwise produces a low-contrast text finding without adding information.
- Incoming fragment links are realigned after sticky enhancement changes the document height. A direct `#contact` navigation was checked against the configured 24px scroll padding.
- Changes between the website/search/AI examples now use a polite, atomic region. The source action returns to the example website and restores the first control's focus.

## Automated accessibility and reflow

axe-core 4.14.1 ran in the browser against the hydrated production build with WCAG 2 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA and best-practice tags. The final set contains 22 distinct scenarios:

| Scenario | Coverage | Result |
| --- | --- | --- |
| Desktop | NL, EN, TR; 1280 × 900 | No reported violations, horizontal overflow or detected clipped semantic text |
| Narrow mobile | NL, EN, TR; 320 × 800 | Same result |
| Enlarged text | NL, EN, TR; 320 × 800; 32px root text | Same result; readable document-flow layout |
| Text spacing | NL, EN, TR; 320 × 800; 1.5 line height, .12em letter spacing, .16em word spacing, 2em paragraph spacing | Same result; readable document-flow layout |
| Short viewport | NL; 320 × 568 | Same result; static motion fallback |
| Reduced-motion JavaScript branch | NL desktop; TR at 390 × 844 | Same result; simulated preference before hydration disables motion |
| Alternate example views | EN search result; TR mobile AI answer | Same result; 49 rules passed per view |
| Representative motion positions | Desktop landscape midpoint and ranking end; 320px landscape midpoint, ranking midpoint and ranking end | Same result |

Other scenarios passed 50 rules. Layered images, gradients, transparent decoration and transformed surfaces leave 20–31 contrast nodes per scenario for manual review; these are not silently counted as automated passes. Representative scenes were visually inspected, and solid/scrimmed foreground-background combinations were reviewed. For example, muted copy against the paper surface is approximately 7.62:1 and the hero's gold italic text is approximately 5.53:1. Decorative reflected lettering and background geometry are hidden from assistive technology.

Narrow reflow and doubled root text were tested independently. These results do not claim that every OS/browser zoom combination or every photographic pixel has been certified.

## Manual interaction and motion

- Tab and Enter activate the skip link and focus `main`.
- The language disclosure opens from the keyboard. Escape closes it and restores summary focus; locale names declare their language.
- Example buttons expose pressed states, work with Enter and identify the updated region. The AI source action restores the website view and first-button focus.
- Whitespace-only names/messages fail validation and focus the relevant field. Valid sample input creates a focused, named local preview explicitly marked as not sent. Submitted details do not enter the URL.
- Form labels, autocomplete, required constraints, input types and length limits were reviewed. The meaningful product image has localized alternative text; decorative repeats/backgrounds have empty alt text or are hidden.
- Native scroll and keyboard input remain available. Landscape/ranking interpolation settles at rest. The bounded footer ripple pauses offscreen/when hidden, closes on reaching the native bottom and rearms after leaving the footer. Its closure does not programmatically scroll the page.
- Both default and mobile water compositions were inspected. Footer links remain outside the decorative collapsing surface.
- The standalone production page produced no console warnings or errors during the interaction checks.

## SEO, metadata and delivery

Production and development responses were checked for all three locales: HTTP 200, correct HTML language, one H1, unique IDs, valid fragment targets, unique localized titles/descriptions, image alt attributes, public canonical URLs, reciprocal NL/EN/TR plus x-default alternates, Open Graph/Twitter fields and valid WebSite/WebPage JSON-LD.

Each localized sharing image returns a 1200 × 630 PNG with localized alternative text. The root redirects permanently to Dutch; unsupported locales return 404. Icon, robots, sitemap and optimized image endpoints respond successfully. The sitemap contains each localized URL and all four language alternates.

Eight environment/origin cases and five invalid-origin cases verify index policy and origin validation. Development, preview environments and loopback origins are noindex. The normal public-origin production build is indexable, and robots allows crawling so noindex can be read where applicable. These are configuration checks, not a deployment or indexing claim.

The fictional Luma atelier remains clearly labelled as a concept. No fabricated ranking, customer outcome, live AI response, traffic statistic or citation guarantee is presented. Brand-family links describe the shared origin; the copy states that linked sites may not yet be published.

The root `pnpm check`, frozen-lockfile installation and production dependency advisory scan are part of publication validation. `pnpm audit --prod` reported no known vulnerabilities at review time; this does not prove that no vulnerabilities exist. Temporary audit tooling lives outside the repository and adds no workspace dependency.

## Limits and operational work

This review is not a WCAG conformance certification. A native screen-reader session, physical iOS/Android and broader browser checks remain unverified. Reduced-motion behavior used a simulated JavaScript media preference; the actual OS/browser preference and higher-contrast CSS media query were source-reviewed rather than changed in the host OS. No field Core Web Vitals or production traffic measurements exist yet.

Real contact delivery, DNS/hosting, live-domain verification, Search Console and production analytics remain separate work. The canonical domain is target configuration. Private collaboration briefs and backend integration are outside this change.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [text-spacing guidance](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html), [localized page alternates](https://developers.google.com/search/docs/specialty/international/localized-versions), [noindex behavior](https://developers.google.com/search/docs/crawling-indexing/block-indexing).
