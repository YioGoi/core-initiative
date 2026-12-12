import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { notFound } from "next/navigation";
import { brands, defaultLocale, familyStoryPath, familyStoryPaths, familyStorySlugs, isLocale, locales } from "@core-initiative/common/config";
import { site, constructOrigin } from "@/config/site";
import { content } from "@/lib/content";
import { familyStoryContent } from "@/lib/family-story-content";
import { brandColours } from "@/lib/identity";
import { BrandGlyph, CoreMark, SeedGeometry } from "@/components/marks";
import { LanguageSwitcher } from "@/components/language-switcher";
import styles from "./story.module.css";

type Props = { params: Promise<{ locale: string; story: string }> };
const studioIds = ["construct", "cookie", "tool", "agent", "reflection", "spoon"] as const;
const websiteSlugs = { nl: "website-laten-maken", en: "website-design", tr: "web-sitesi-tasarimi" };
const webshopSlugs = { nl: "webshop-laten-maken", en: "ecommerce-website-design", tr: "e-ticaret-sitesi-tasarimi" };
const guideSlugs = { nl: "website-webshop-voorbereiden", en: "website-webshop-preparation", tr: "web-sitesi-eticaret-hazirlik" };

function resolve(locale: string, story: string) {
  if (!isLocale(locale) || familyStorySlugs[locale] !== story) notFound();
  return { locale, copy: familyStoryContent[locale] };
}

export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? [{ story: familyStorySlugs[params.locale] }] : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const values = await params;
  const { locale, copy: c } = resolve(values.locale, values.story);
  const socialLocales = { nl: "nl_NL", en: "en_GB", tr: "tr_TR" };
  const image = { url: `/${locale}/opengraph-image/share`, width: 1200, height: 630, alt: "Core Initiative" };
  return {
    title: c.meta.title, description: c.meta.description,
    robots: { index: site.indexable, follow: site.indexable },
    alternates: { canonical: familyStoryPath(locale), languages: { ...familyStoryPaths, "x-default": familyStoryPath(defaultLocale) } },
    openGraph: { type: "article", title: c.meta.title, description: c.meta.description, url: familyStoryPath(locale), siteName: site.name, locale: socialLocales[locale], alternateLocale: locales.filter(l => l !== locale).map(l => socialLocales[l]), images: [image] },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description, images: [image] },
  };
}

export default async function FamilyStoryPage({ params }: Props) {
  const values = await params;
  const { locale, copy: c } = resolve(values.locale, values.story);
  const base = content[locale];
  const home = `/${locale}`;
  const url = new URL(familyStoryPath(locale), site.origin).href;
  const organizationId = `${site.origin}/#organization`;
  const sections = [
    { id: "origin", title: c.chapters[0].title },
    { id: "character", title: c.chapters[1].title },
    { id: "worlds", title: c.map.title },
    { id: "foundation", title: c.decisions.title },
    { id: "construct", title: c.construct.title },
  ];
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": organizationId, name: site.name, url: site.origin },
    { "@type": "WebSite", "@id": `${site.origin}/#website`, url: site.origin, name: site.name, publisher: { "@id": organizationId } },
    { "@type": "WebPage", "@id": `${url}#page`, url, name: c.meta.title, description: c.meta.description, inLanguage: locale, isPartOf: { "@id": `${site.origin}/#website` }, mainEntity: { "@id": `${url}#article` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Article", "@id": `${url}#article`, headline: c.title, description: c.meta.description, inLanguage: locale, mainEntityOfPage: { "@id": `${url}#page` }, author: { "@id": organizationId }, publisher: { "@id": organizationId } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: new URL(home, site.origin).href },
      { "@type": "ListItem", position: 2, name: c.name, item: url },
    ] },
  ] };

  return <div className={styles.page}>
    <a className="skip-link" href="#main">{base.skip}</a>
    <header className={`site-header wrap ${styles.header}`} id="top">
      <a className="wordmark" href={home} aria-label="Core Initiative"><CoreMark /><span lang="en">CORE<br />INITIATIVE</span></a>
      <div className="header-actions"><LanguageSwitcher locale={locale} label={base.language} paths={familyStoryPaths} /><a className="header-contact" href={`${home}#contact`}>{base.contactAction}</a></div>
    </header>
    <main id="main" tabIndex={-1}>
      <article>
        <section className={`${styles.hero} wrap`} aria-labelledby="story-title">
          <nav className={styles.breadcrumb} aria-label={c.breadcrumb}><a href={home}>Core Initiative</a><span aria-hidden="true">/</span><span aria-current="page">{c.name}</span></nav>
          <div className={styles.heroGrid}>
            <div><p className="eyebrow">{c.label}</p><h1 id="story-title">{c.title}</h1><p className={styles.intro}>{c.intro}</p></div>
            <div className={styles.emblem} aria-hidden="true"><SeedGeometry /><CoreMark />{brandColours.map((colour, i) => <span key={colour} style={{ "--colour": colour, "--angle": `${i * 60}deg` } as CSSProperties}><BrandGlyph kind={i} /></span>)}</div>
          </div>
          <p className={styles.note}>{c.note}</p>
        </section>
        <div className={`${styles.reading} wrap`}>
          <nav className={styles.contents} aria-label={c.contents}><p className="eyebrow">{c.contents}</p><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ol></nav>
          <div className={styles.chapters}>{c.chapters.map((chapter, i) => <section id={sections[i].id} key={chapter.title} aria-labelledby={`${sections[i].id}-title`}><p className={styles.number} aria-hidden="true">0{i + 1}</p><h2 id={`${sections[i].id}-title`}>{chapter.title}</h2>{chapter.paragraphs.map(p => <p key={p}>{p}</p>)}</section>)}</div>
        </div>
        <section className={`${styles.worlds} wrap`} id="worlds" aria-labelledby="worlds-title">
          <div className={styles.sectionIntro}><p className="eyebrow">Core Initiative</p><h2 id="worlds-title">{c.map.title}</h2><p>{c.map.text}</p></div>
          <figure><div className={styles.studioGrid}>{studioIds.map((id, i) => {
            const item = base.collective.items[i];
            const origin = id === "construct" ? constructOrigin : brands[id].origin;
            return <a className={styles.studio} key={id} href={`${origin}/${locale}`} style={{ "--colour": brandColours[i] } as CSSProperties}>
              <div className={styles.studioArt} aria-hidden="true"><BrandGlyph kind={i} /><span>0{i + 1}</span></div>
              <div className={styles.studioCopy}><p className="eyebrow">{item.focus}</p><h3>{item.name}</h3><p>{item.text}</p><span className={styles.visit}>{c.map.visit} {item.name}</span></div>
            </a>;
          })}</div><figcaption className={styles.caption}>{c.map.caption}</figcaption></figure>
        </section>
        <section className={`${styles.foundation} wrap`} id="foundation" aria-labelledby="foundation-title"><h2 id="foundation-title">{c.decisions.title}</h2><ol className={styles.decisions}>{c.decisions.items.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol></section>
        <section className={`${styles.contribution} wrap`} id="construct" aria-labelledby="construct-title"><div className={styles.contributionMark} aria-hidden="true"><BrandGlyph kind={0} /><span>Construct</span></div><div><h2 id="construct-title">{c.construct.title}</h2>{c.construct.paragraphs.map(p => <p key={p}>{p}</p>)}<nav className={styles.links} aria-label="Construct"><a href={`${constructOrigin}/${locale}/${websiteSlugs[locale]}`}>{c.construct.website}</a><a href={`${constructOrigin}/${locale}/${webshopSlugs[locale]}`}>{c.construct.webshop}</a><a href={`${constructOrigin}/${locale}/guides/${guideSlugs[locale]}`}>{c.construct.guide}</a></nav></div></section>
        <section className={`${styles.next} wrap`} aria-labelledby="next-title"><CoreMark /><div><h2 id="next-title">{c.next.title}</h2><p>{c.next.text}</p><a className="core-button" href={`${home}#contact`}>{c.next.action}</a></div></section>
      </article>
    </main>
    <footer className={`${styles.footer} wrap`}><a href={home}>Core Initiative</a><p>{base.footer.line}</p><a href="#top">{base.footer.back}</a></footer>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
  </div>;
}
