import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, defaultLocale, familyStoryPath, isLocale, locales } from "@core-initiative/common/config";
import { site } from "@/config/site";
import { AgentMark, CoreMark } from "@/components/marks";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ContactForm } from "@/components/contact-form";
import { CircuitFooter } from "@/components/circuit-footer";
import { content } from "@/lib/content";
import { businessServiceContent } from "@/lib/business-service-content";
import { businessServicePath, businessServicePaths, businessServiceSlugs } from "@/lib/business-service-paths";
import styles from "./business-service.module.css";

type Props = { params: Promise<{ locale: string; service: string }> };
function resolvePage(locale: string, service: string) {
  if (!isLocale(locale) || businessServiceSlugs[locale] !== service) notFound();
  return { locale, copy: businessServiceContent[locale] };
}
export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { locale: string } }) {
  return isLocale(params.locale) ? [{ service: businessServiceSlugs[params.locale] }] : [];
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const values = await params;
  const { locale, copy } = resolvePage(values.locale, values.service);
  const socialLocales = { nl: "nl_NL", en: "en_GB", tr: "tr_TR" };
  const image = { url: `/${locale}/opengraph-image/share`, width: 1200, height: 630, alt: "Agent by Core Initiative" };
  return {
    title: copy.meta.title, description: copy.meta.description,
    alternates: { canonical: businessServicePath(locale), languages: { ...businessServicePaths, "x-default": businessServicePath(defaultLocale) } },
    openGraph: { type: "website", title: copy.meta.title, description: copy.meta.description, siteName: "Agent by Core Initiative", url: businessServicePath(locale), locale: socialLocales[locale], alternateLocale: locales.filter(l => l !== locale).map(l => socialLocales[l]), images: [image] },
    twitter: { card: "summary_large_image", title: copy.meta.title, description: copy.meta.description, images: [image] },
    robots: { index: site.indexable, follow: site.indexable },
  };
}

export default async function BusinessServicePage({ params }: Props) {
  const values = await params;
  const { locale, copy: c } = resolvePage(values.locale, values.service);
  const base = content[locale];
  const home = `/${locale}`;
  const url = new URL(businessServicePath(locale), site.origin).href;
  const studioId = `${site.origin}/#studio`;
  const websiteId = `${site.origin}/#website`;
  const contactCopy = { ...base.contact, ...c.contact };
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": studioId, name: "Agent", url: site.origin, parentOrganization: { "@type": "Organization", name: brands.core.name, url: brands.core.origin } },
    { "@type": "WebSite", "@id": websiteId, name: "Agent", url: site.origin, publisher: { "@id": studioId } },
    { "@type": "WebPage", "@id": `${url}#page`, name: c.meta.title, description: c.meta.description, url, inLanguage: locale, isPartOf: { "@id": websiteId }, mainEntity: { "@id": `${url}#service` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Service", "@id": `${url}#service`, name: c.labels.name, description: c.meta.description, url, provider: { "@id": studioId } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: "Agent", item: new URL(home, site.origin).href },
      { "@type": "ListItem", position: 2, name: c.labels.name, item: url },
    ] },
  ] };
  return <div className={`agent-experience ${styles.page}`}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#main">{base.skip}</a>
    <header className="site-header wrap" id="top">
      <a className="brand" href={home} aria-label="Agent by Core Initiative"><AgentMark /><span>agent</span></a>
      <nav className="main-nav" aria-label={c.labels.name}><a href="#applications">{c.labels.examples}</a><a href="#control">{c.labels.control}</a><a href="#approach">{c.labels.process}</a></nav>
      <div className="header-actions"><LanguageSwitcher locale={locale} label={base.language} paths={businessServicePaths} /><a className="header-contact" href="#contact">{base.contactAction}</a></div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className={`wrap ${styles.hero}`} aria-labelledby="service-title">
        <nav className={styles.breadcrumb} aria-label={c.labels.breadcrumb}><ol><li><a href={home}>{c.labels.home}</a></li><li aria-current="page">{c.labels.name}</li></ol></nav>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}><p className="eyebrow">{c.hero.eyebrow}</p><h1 id="service-title">{c.hero.title}</h1><p className={styles.lead}>{c.hero.text}</p><div className={styles.actions}><a className="button" href="#contact">{c.hero.primary}</a><a className={styles.inlineLink} href="#applications">{c.hero.secondary}</a></div></div>
          <figure className={styles.workflow}>
            <div className={styles.workflowScene} aria-hidden="true"><div className={styles.workflowGrid} /><div className={styles.orbit} /><div className={styles.orbitInner} />
              <ol className={styles.workflowSteps}>{c.hero.stages.map((stage, i) => <li className={styles.workflowStep} key={stage}><span className={styles.stepIndex}>0{i + 1}</span><span>{stage}</span>{i === 3 ? <AgentMark /> : <span className={styles.node} />}</li>)}</ol>
            </div><figcaption>{c.hero.artNote}</figcaption>
          </figure>
        </div>
        <a className={`core-signature ${styles.signature}`} href={`${brands.core.origin}/${locale}`}><CoreMark /><span>Core Initiative<small>{base.hero.note}</small></span></a>
      </section>
      <section className={`wrap ${styles.intro}`} aria-labelledby="intro-title"><h2 id="intro-title">{c.intro.title}</h2><p>{c.intro.text}</p></section>
      <section className={`wrap ${styles.section}`} id="applications" aria-labelledby="examples-title"><p className="eyebrow">{c.labels.examples}</p><h2 id="examples-title">{c.examples.title}</h2><div className={styles.examples}>{c.examples.items.map((item, i) => <article className={styles.example} key={item.title}><span className={styles.caseIndex} aria-hidden="true">0{i + 1}</span><h3>{item.title}</h3><dl>{[item.situation, item.support, item.review].map((text, index) => <div key={c.examples.labels[index]}><dt>{c.examples.labels[index]}</dt><dd>{text}</dd></div>)}</dl></article>)}</div></section>
      <section className={`wrap ${styles.control}`} id="control" aria-labelledby="control-title"><div className={styles.controlHeading}><p className="eyebrow">{c.labels.control}</p><h2 id="control-title">{c.control.title}</h2><p>{c.control.text}</p></div><ul className={styles.controls}>{c.control.items.map(item => <li key={item.title}><span className={styles.controlNode} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></li>)}</ul></section>
      <section className={`wrap ${styles.section}`} id="approach" aria-labelledby="approach-title"><p className="eyebrow">{c.labels.process}</p><h2 id="approach-title">{c.process.title}</h2><ol className={styles.process}>{c.process.items.map((item, i) => <li key={item.title}><span className={styles.caseIndex} aria-hidden="true">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol><p className={styles.note}>{c.process.note}</p></section>
      <section className={`wrap ${styles.evidence}`} aria-labelledby="evidence-title"><div><p className="eyebrow">{c.evidence.label}</p><h2 id="evidence-title">{c.evidence.title}</h2><p>{c.evidence.text}</p><a className="button button-dark" href="https://www.yigit-dogan.dev/projects#ai-team" target="_blank" rel="noopener noreferrer">{c.evidence.action}<span className="sr-only"> ({c.evidence.external})</span></a><p className={styles.note}>{c.evidence.note}</p></div><aside className={styles.family} aria-labelledby="family-title"><CoreMark /><h3 id="family-title">{c.family.title}</h3><p>{c.family.text}</p><a className={styles.inlineLink} href={`${brands.core.origin}${familyStoryPath(locale)}`}>{c.family.action}</a></aside></section>
      <section className={`wrap ${styles.faq}`} id="questions" aria-labelledby="questions-title"><div><p className="eyebrow">{c.labels.faq}</p><h2 id="questions-title">{c.faq.title}</h2></div><div>{c.faq.items.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
      <section className="contact wrap" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><p className="eyebrow">{base.contact.label}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.description}</p><AgentMark className="contact-mark" /></div><ContactForm copy={contactCopy} locale={locale} /></section>
    </main>
    <footer className="agent-footer wrap"><div className="footer-top"><p>{base.footer.line}</p><a className="text-link" href="#top">{base.footer.back}</a></div><div className="footer-wordmark" aria-hidden="true"><span>ag</span><span className="footer-slit" /><span>ent</span><AgentMark /></div><CircuitFooter /><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Agent by Core Initiative</a><a href={home}>{c.labels.home}</a><span>{base.footer.rights}</span></div></footer>
  </div>;
}
