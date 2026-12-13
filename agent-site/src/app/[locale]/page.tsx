import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { brands, defaultLocale, isLocale, locales } from "@core-initiative/common/config";
import { content } from "@/lib/content";
import { businessServiceContent } from "@/lib/business-service-content";
import { businessServicePath } from "@/lib/business-service-paths";
import serviceStyles from "./[service]/business-service.module.css";
import { site } from "@/config/site";
import { AgentMark, CoreMark, Portal } from "@/components/marks";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ContactForm } from "@/components/contact-form";
import { MotionExperience } from "@/components/motion-experience";
import { WorkflowStudy } from "@/components/workflow-study";
import { CircuitFooter } from "@/components/circuit-footer";

type Props = { params: Promise<{ locale: string }> };
const ogLocales = { nl: "nl_NL", en: "en_GB", tr: "tr_TR" };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = content[locale];
  return {
    title: c.meta.title, description: c.meta.description,
    alternates: { canonical: `${site.origin}/${locale}`, languages: { ...Object.fromEntries(locales.map(l => [l, `${site.origin}/${l}`])), "x-default": `${site.origin}/${defaultLocale}` } },
    openGraph: { title: c.meta.title, description: c.meta.description, siteName: "Agent by Core Initiative", url: `${site.origin}/${locale}`, type: "website", locale: ogLocales[locale], alternateLocale: locales.filter(l => l !== locale).map(l => ogLocales[l]) },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
    robots: { index: site.indexable, follow: site.indexable },
  };
}

export default async function Page({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = content[locale];
  const service = businessServiceContent[locale].homeTeaser;
  const family = [brands.tool, brands.cookie, brands.construct];
  const websiteId = `${site.origin}/#website`;
  const graph = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": websiteId, name: "Agent", url: site.origin, inLanguage: [...locales], isPartOf: { "@type": "WebSite", "@id": `${brands.core.origin}/#website`, name: "Core Initiative", url: brands.core.origin } },
    { "@type": "WebPage", "@id": `${site.origin}/${locale}#page`, name: c.meta.title, description: c.meta.description, url: `${site.origin}/${locale}`, inLanguage: locale, isPartOf: { "@id": websiteId } },
  ] };
  return <MotionExperience>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#main">{c.skip}</a>
    <header className="site-header wrap" id="top">
      <a className="brand" href={`/${locale}`} aria-label="Agent by Core Initiative"><AgentMark /><span>agent</span></a>
      <nav className="main-nav" aria-label={c.hero.eyebrow}><a href="#approach">{c.nav[0]}</a><a href="#expertise">{c.nav[1]}</a><a href="#ai-team">{c.nav[2]}</a></nav>
      <div className="header-actions"><LanguageSwitcher locale={locale} label={c.language} /><a className="header-contact" href="#contact">{c.contactAction}</a></div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className="hero-sequence" data-motion-scene aria-labelledby="hero-title">
        <div className="hero-stage wrap" data-motion-stage>
          <div className="hero-copy"><p className="eyebrow">{c.hero.eyebrow}</p><h1 id="hero-title" aria-label={c.hero.title.join(" ")}>{c.hero.title.map((line,i) => <span className={i === 1 ? "hero-working" : undefined} key={line}>{line}{i < 2 && " "}</span>)}</h1><p className="hero-description">{c.hero.description}</p><a className="button" href="#expertise">{c.hero.action}</a></div>
          <figure className="hero-art"><div className="hero-art-header"><span className="label">{c.hero.caption}</span><AgentMark /></div><Portal /><div className="portal-labels" aria-hidden="true">{c.hero.labels.map((label,i) => <span key={label} className={`portal-label-${i}`}>{label}</span>)}</div><figcaption>{c.hero.figure}</figcaption></figure>
          <div className="hero-baseline"><a className="core-signature" href={`${brands.core.origin}/${locale}`}><CoreMark /><span>Core Initiative<small>{c.hero.note}</small></span></a><a className="scroll-hint" href="#approach"><span className="scroll-track" aria-hidden="true"><i /></span>{c.hero.explore}</a></div>
        </div>
      </section>

      <section className="intro wrap" id="approach" aria-labelledby="intro-title"><p className="eyebrow">{c.intro.label}</p><div className="intro-grid"><h2 id="intro-title">{c.intro.title[0]}<br /><span>{c.intro.title[1]}</span></h2><p>{c.intro.text}</p></div></section>

      <section className="flow-sequence" id="in-motion" data-motion-scene aria-labelledby="flow-title"><div className="flow-stage wrap" data-motion-stage><div className="flow-heading"><div><p className="eyebrow">{c.flow.label}</p><h2 id="flow-title">{c.flow.title}</h2></div><p>{c.flow.description}</p></div><WorkflowStudy copy={c.flow} /></div></section>

      <section className="services wrap" id="expertise" aria-labelledby="services-title"><div className="section-heading"><p className="eyebrow">{c.services.label}</p><h2 id="services-title">{c.services.title}</h2><p>{c.services.intro}</p></div><div className="service-list">{c.services.items.map((service,i) => <article className={`service-row service-${i}`} key={service.title}><div className="service-symbol" aria-hidden="true"><i /><i /><i /></div><div><h3>{service.title}</h3><span className="service-detail">{service.detail}</span></div><p>{service.text}</p></article>)}</div><aside className={serviceStyles.homeTeaser}><div><h3>{service.title}</h3><p>{service.text}</p></div><a className="button button-dark" href={businessServicePath(locale)}>{service.link}</a></aside></section>

      <section className="product-section wrap" id="ai-team" aria-labelledby="product-title"><div className="product-copy"><p className="eyebrow">{c.product.label}</p><h2 id="product-title">{c.product.title}<span aria-hidden="true">/</span></h2><p className="product-intro">{c.product.intro}</p><p>{c.product.text}</p><a className="button button-dark" href="https://www.yigit-dogan.dev/projects#ai-team" target="_blank" rel="noopener noreferrer">{c.product.action}<span className="sr-only"> ({c.product.external})</span></a><p className="product-scope">{c.product.scope}</p></div><figure className="product-record"><div className="record-top"><span className="label">{c.product.status}</span><AgentMark /></div><div className="record-heading"><span className="label">AI TEAM</span><p>{c.product.record}</p></div><ol className="record-steps">{c.product.roles.map((role,i) => <li key={role}><span className="record-check" aria-hidden="true">{i === 3 ? <span /> : <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="m3 8 3 3 7-7" /></svg>}</span><span>{role}</span></li>)}</ol><div className="record-result"><span className="label">{c.product.ready}</span><p>{c.product.noAuto}</p></div><figcaption>{c.product.note}</figcaption></figure></section>

      <section className="handoff-sequence" data-motion-scene aria-labelledby="handoff-title"><div className="handoff-stage wrap" data-motion-stage><div className="handoff-copy"><p className="eyebrow">{c.handoff.label}</p><h2 id="handoff-title">{c.handoff.title[0]}<br /><span>{c.handoff.title[1]}</span></h2><p>{c.handoff.text}</p><ul>{c.handoff.points.map(point => <li key={point}>{point}</li>)}</ul></div><figure className="handoff-art"><div className="handoff-orbit" aria-hidden="true"><div className="handoff-layer layer-one" /><div className="handoff-layer layer-two" /><div className="handoff-layer layer-three" /></div><div className="handoff-sheet"><AgentMark /><p className="sheet-heading">{c.handoff.sheet}</p><div className="sheet-lines" aria-hidden="true"><i /><i /><i /><i /></div><span className="sheet-stamp">{c.handoff.stamp}</span></div><figcaption>{c.hero.figure}</figcaption></figure></div></section>

      <section className="family wrap" id="collective" aria-labelledby="family-title"><div className="family-origin"><CoreMark /><p className="eyebrow">{c.family.label}</p></div><div className="family-main"><h2 id="family-title">{c.family.title}</h2><p>{c.family.text}</p><div className="family-links">{c.family.links.map((brand,i) => <a href={`${family[i].origin}/${locale}`} key={brand.name}><span>{brand.name}</span><small>{brand.focus}</small></a>)}</div><a className="text-link" href={`${brands.core.origin}/${locale}`}>{c.family.core}</a><p className="study-note">{c.family.note}</p></div></section>

      <section className="contact wrap" id="contact" aria-labelledby="contact-title"><div className="contact-copy"><p className="eyebrow">{c.contact.label}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.description}</p><AgentMark className="contact-mark" /></div><ContactForm copy={c.contact} locale={locale} /></section>
    </main>
    <footer className="agent-footer wrap"><div className="footer-top"><p>{c.footer.line}</p><a className="text-link" href="#top">{c.footer.back}</a></div><div className="footer-wordmark" aria-hidden="true"><span>ag</span><span className="footer-slit" /><span>ent</span><AgentMark /></div><CircuitFooter/><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Agent by Core Initiative</a><span>{c.footer.rights}</span><span>{c.footer.prototype}</span></div></footer>
  </MotionExperience>;
}
