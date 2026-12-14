import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, defaultLocale, isLocale, locales } from "@core-initiative/common/config";
import { ElasticFooter } from "@/components/elastic-footer";
import { LanguageSwitcher } from "@/components/language-switcher";
import { WebsiteDecisionGuide } from "@/components/website-decision-guide";
import { websiteDecisionContent } from "@/lib/website-decision-content";
import { websiteDecisionPath, websiteDecisionPaths, websiteDecisionSlugs } from "@/lib/website-decision-paths";
import { PreparationChecklist } from "@/components/preparation-checklist";
import { SquareMark } from "@/components/marks";
import { site } from "@/config/site";
import { content } from "@/lib/content";
import { preparationGuideContent } from "@/lib/preparation-guide-content";
import { preparationGuidePath, preparationGuidePaths, preparationGuideSlugs } from "@/lib/preparation-guide-paths";
import { serviceIds, servicePath } from "@/lib/service-paths";
import { serviceContent } from "@/lib/services";
import styles from "./preparation-guide.module.css";

type Props = { params: Promise<{ locale: string; guide: string }> };

function resolvePage(locale: string, guide: string) {
  if (!isLocale(locale)) notFound();
  if (guide === websiteDecisionSlugs[locale]) return { kind: "decision" as const, locale, copy: websiteDecisionContent[locale] };
  if (guide === preparationGuideSlugs[locale]) return { kind: "preparation" as const, locale, copy: preparationGuideContent[locale] };
  notFound();
}

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? [preparationGuideSlugs[params.locale], websiteDecisionSlugs[params.locale]].map(guide => ({ guide })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const values = await params;
  const { locale, copy, kind } = resolvePage(values.locale, values.guide);
  const pathForLocale = kind === "decision" ? websiteDecisionPath : preparationGuidePath;
  const path = pathForLocale(locale);
  const paths = kind === "decision" ? websiteDecisionPaths : preparationGuidePaths;
  const socialLocales = { nl: "nl_NL", en: "en_GB", tr: "tr_TR" };
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: "Construct — Web & e-commerce" };
  return {
    metadataBase: new URL(site.origin), title: copy.meta.title, description: copy.meta.description,
    robots: { index: site.indexable, follow: site.indexable },
    alternates: { canonical: path, languages: { ...paths, "x-default": pathForLocale(defaultLocale) } },
    openGraph: { type: "article", title: copy.meta.title, description: copy.meta.description, url: path, siteName: site.name, locale: socialLocales[locale], alternateLocale: locales.filter(language => language !== locale).map(language => socialLocales[language]), images: [image] },
    twitter: { card: "summary_large_image", title: copy.meta.title, description: copy.meta.description, images: [image] },
  };
}

export default async function PreparationGuidePage({ params }: Props) {
  const values = await params;
  const resolved = resolvePage(values.locale, values.guide);
  if (resolved.kind === "decision") return <WebsiteDecisionGuide locale={resolved.locale} />;
  const { locale, copy: c } = resolved;
  const decision = websiteDecisionContent[locale].related;
  const base = content[locale];
  const home = `/${locale}`;
  const pageUrl = new URL(preparationGuidePath(locale), site.origin).href;
  const studioId = `${site.origin}/#studio`;
  const sections = [
    { id: "checklist", label: c.hero.action },
    { id: "website", label: c.labels.common },
    { id: "webshop", label: c.labels.shop },
    { id: "planning", label: c.labels.planning },
    { id: "first-conversation", label: c.labels.start },
  ];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": studioId, name: site.name, url: site.origin },
      { "@type": "WebSite", "@id": `${site.origin}/#website`, url: `${site.origin}/`, name: site.name, publisher: { "@id": studioId } },
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: c.meta.title, inLanguage: locale, isPartOf: { "@id": `${site.origin}/#website` }, mainEntity: { "@id": `${pageUrl}#article` }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` } },
      { "@type": "Article", "@id": `${pageUrl}#article`, headline: c.hero.title, description: c.meta.description, inLanguage: locale, url: pageUrl, mainEntityOfPage: { "@id": `${pageUrl}#webpage` }, author: { "@id": studioId }, publisher: { "@id": studioId } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: new URL(home, site.origin).href },
        { "@type": "ListItem", position: 2, name: c.labels.name, item: pageUrl },
      ] },
    ],
  };

  return <div className={`construct-experience ${styles.page}`}>
    <a className="skip-link" href="#main">{base.nav.skip}</a>
    <header className="site-head"><div className="head-inner wrap">
      <a className="brand" href={home}><SquareMark /><span><strong>Construct</strong>{" "}<small lang="en">by Core Initiative</small></span></a>
      <nav className="main-nav" aria-label="Construct"><a href="#website">{c.labels.common}</a><a href="#webshop">{c.labels.shop}</a></nav>
      <div className="head-actions"><LanguageSwitcher locale={locale} label={base.nav.language} paths={preparationGuidePaths} /><a className="head-contact" href="#next-step">{c.labels.contact}</a></div>
    </div></header>
    <main id="main" tabIndex={-1}>
      <section className={`${styles.hero} wrap`} id="top" aria-labelledby="guide-title">
        <nav className={styles.breadcrumb} aria-label={c.labels.breadcrumb}><ol><li><a href={home}>{c.labels.home}</a></li><li aria-current="page">{c.labels.name}</li></ol></nav>
        <div className={styles.heroCopy}><p className="eyebrow">{c.hero.eyebrow}</p><h1 id="guide-title">{c.hero.title}</h1><p className={styles.intro}>{c.hero.intro}</p><a className="button button-dark" href="#checklist">{c.hero.action}</a></div>
        <div className={styles.paperStack} aria-hidden="true"><div className={styles.paperBack} /><div className={styles.paper}><span className={styles.paperMark} /><i /><i /><div>{[0,1,2,3].map(i => <span key={i}><b /><em /></span>)}</div></div></div>
        <p className={styles.note}>{c.hero.note}</p>
      </section>
      <div className={`${styles.layout} wrap`}>
        <aside className={styles.contents}><nav aria-label={c.labels.contents}><p className="eyebrow">{c.labels.contents}</p><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}</ol></nav></aside>
        <article className={styles.article} aria-labelledby="guide-title">
          <PreparationChecklist copy={c.checklist} />
          <section className={styles.chapter} id="website" aria-labelledby="website-title"><p className="eyebrow">01 / Construct</p><h2 id="website-title">{c.common.title}</h2><p className={styles.chapterIntro}>{c.common.intro}</p>{c.common.items.map(item => <div className={styles.topic} key={item.title}><h3>{item.title}</h3><p>{item.text}</p><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div>)}</section>
          <section className={`${styles.chapter} ${styles.shop}`} id="webshop" aria-labelledby="webshop-title">
            <p className="eyebrow">02 / Construct</p>
            <h2 id="webshop-title">{c.shop.title}</h2>
            <p className={styles.chapterIntro}>{c.shop.intro}</p>
            {c.shop.items.map(item => <div className={styles.topic} key={item.title}><h3>{item.title}</h3><p>{item.text}</p><ul>{item.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div>)}
            <aside className={styles.shopService} id="webshop-service" aria-labelledby="webshop-service-title">
              <p className={`eyebrow ${styles.shopServiceLabel}`}>{c.shop.service.label}</p>
              <h3 id="webshop-service-title">{c.shop.service.title}</h3>
              <p className={styles.shopServiceText}>{c.shop.service.text}</p>
              <a className={`button ${styles.shopServiceLink}`} href={servicePath("webshop", locale)}>{c.shop.service.link}</a>
            </aside>
          </section>
          <section className={styles.chapter} id="planning" aria-labelledby="planning-title"><p className="eyebrow">03 / Construct</p><h2 id="planning-title">{c.planning.title}</h2><div className={styles.paragraphs}>{c.planning.paragraphs.map(p => <p key={p}>{p}</p>)}</div><aside className={styles.decisionGuide} aria-labelledby="decision-guide-title"><h3 id="decision-guide-title">{decision.title}</h3><p>{decision.text}</p><a href={websiteDecisionPath(locale)}>{decision.link}</a></aside></section>
          <section className={styles.chapter} id="first-conversation" aria-labelledby="conversation-title"><p className="eyebrow">04 / Construct</p><h2 id="conversation-title">{c.start.title}</h2><ol className={styles.brief}>{c.start.questions.map(question => <li key={question}>{question}</li>)}</ol><p className={styles.accessNote}>{c.start.note}</p></section>
          <section className={styles.sources} aria-labelledby="sources-title"><h2 id="sources-title">{c.labels.sources}</h2><p>{c.sourcesNote}</p><a href="https://help.shopify.com/en/manual/products/add-update-products">{c.sourceLink} — Shopify</a></section>
        </article>
      </div>
      <section className={`${styles.next} wrap`} id="next-step" aria-labelledby="next-title"><p className="eyebrow">{c.labels.related}</p><h2 id="next-title">{c.related.title}</h2><p>{c.related.text}</p><div className={styles.serviceLinks}>{serviceIds.map(id => <a key={id} href={servicePath(id, locale)}><h3>{serviceContent[id][locale].labels.service}</h3><span>{serviceContent[id][locale].hero.eyebrow}</span></a>)}</div><a className={styles.email} href="mailto:construct@coreinitiative.nl">construct@coreinitiative.nl</a></section>
    </main>
    <ElasticFooter><footer className="site-footer wrap"><div className="footer-top"><p>{base.footer.line}</p><a href="#top">{base.footer.top}</a></div><div className="footer-wordmark" aria-hidden="true">Construct<span /></div><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Core Initiative</a><span>Web & e-commerce</span><span>© {new Date().getFullYear()} Construct</span></div></footer></ElasticFooter>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
  </div>;
}
