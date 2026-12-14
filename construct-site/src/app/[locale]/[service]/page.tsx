import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { brands, defaultLocale, familyStoryPath, isLocale } from "@core-initiative/common/config";
import { ContactForm } from "@/components/contact-form";
import { ElasticFooter } from "@/components/elastic-footer";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Seed, SquareMark } from "@/components/marks";
import { site, coreOrigin } from "@/config/site";
import { familyStoryTeaser } from "@/lib/family-story-content";
import { content } from "@/lib/content";
import { websiteDecisionContent } from "@/lib/website-decision-content";
import { websiteDecisionPath } from "@/lib/website-decision-paths";
import { preparationGuideContent } from "@/lib/preparation-guide-content";
import { preparationGuidePath } from "@/lib/preparation-guide-paths";
import { relatedServiceLabels, serviceContent } from "@/lib/services";
import { serviceIds, servicePath, servicePaths, serviceSlugs } from "@/lib/service-paths";
import styles from "./website-service.module.css";

type Props = { params: Promise<{ locale: string; service: string }> };

function resolvePage(locale: string, service: string) {
  if (!isLocale(locale)) notFound();
  const id = serviceIds.find(id => serviceSlugs[id][locale] === service);
  if (!id) notFound();
  return { id, locale, copy: serviceContent[id][locale] };
}

function CommerceStudy({ note }: { note: string }) {
  return <figure className={styles.commerceStudy}>
    <div className={styles.commerceScene} aria-hidden="true">
      <div className={styles.commerceGrid} />
      <div className={styles.commerceBack} />
      <div className={styles.commercePanel}>
        <div className={styles.commerceBar}><span /><i /><i /></div>
        <div className={styles.commerceProduct}><Image src="/images/touch-synth-cutout.png" alt="" fill sizes="(max-width: 760px) 85vw, 36vw" preload /></div>
        <div className={styles.commerceOptions}><i /><i /><i /></div>
      </div>
      <div className={styles.commerceOrder}><span /><i /><i /><b /></div>
    </div>
    <figcaption>{note}</figcaption>
  </figure>;
}

export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  return isLocale(locale) ? serviceIds.map(id => ({ service: serviceSlugs[id][locale] })) : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const values = await params;
  const { id, locale, copy } = resolvePage(values.locale, values.service);
  const path = servicePath(id, locale);
  const paths = servicePaths(id);
  const socialLocales = { nl: "nl_NL", en: "en_GB", tr: "tr_TR" };
  const image = { url: `/${locale}/opengraph-image`, width: 1200, height: 630, alt: "Construct — Web & e-commerce" };
  return {
    metadataBase: new URL(site.origin),
    title: copy.meta.title,
    description: copy.meta.description,
    robots: { index: site.indexable, follow: site.indexable },
    alternates: { canonical: path, languages: { ...paths, "x-default": servicePath(id, defaultLocale) } },
    openGraph: {
      type: "website", title: copy.meta.title, description: copy.meta.description,
      siteName: site.name, url: path, locale: socialLocales[locale], images: [image],
      alternateLocale: Object.entries(socialLocales).filter(([language]) => language !== locale).map(([, value]) => value),
    },
    twitter: { card: "summary_large_image", title: copy.meta.title, description: copy.meta.description, images: [image] },
  };
}

export default async function ConstructServicePage({ params }: Props) {
  const values = await params;
  const { id, locale, copy: c } = resolvePage(values.locale, values.service);
  const base = content[locale];
  const story = familyStoryTeaser[locale];
  const preparation = preparationGuideContent[locale];
  const home = `/${locale}`;
  const pageUrl = new URL(servicePath(id, locale), site.origin).href;
  const studioId = `${site.origin}/#studio`;
  const websiteId = `${site.origin}/#website`;
  const configuredEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  const email = configuredEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(configuredEmail) ? configuredEmail : "construct@coreinitiative.nl";
  const contactCopy = { ...base.contact, name: c.contact.name, email: c.contact.email, business: c.contact.business, message: c.contact.message, placeholder: c.contact.placeholder };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": studioId, name: site.name, url: site.origin, parentOrganization: { "@type": "Organization", name: brands.core.name, url: brands.core.origin } },
      { "@type": "WebSite", "@id": websiteId, name: site.name, url: `${site.origin}/`, publisher: { "@id": studioId } },
      { "@type": "WebPage", "@id": `${pageUrl}#webpage`, url: pageUrl, name: c.meta.title, description: c.meta.description, inLanguage: locale, isPartOf: { "@id": websiteId }, mainEntity: { "@id": `${pageUrl}#service` }, breadcrumb: { "@id": `${pageUrl}#breadcrumb` } },
      { "@type": "Service", "@id": `${pageUrl}#service`, name: c.labels.service, description: c.meta.description, url: pageUrl, provider: { "@id": studioId } },
      { "@type": "BreadcrumbList", "@id": `${pageUrl}#breadcrumb`, itemListElement: [
        { "@type": "ListItem", position: 1, name: site.name, item: new URL(home, site.origin).href },
        { "@type": "ListItem", position: 2, name: c.labels.service, item: pageUrl },
      ] },
    ],
  };

  return <div className={`construct-experience ${styles.page}`}>
    <a className="skip-link" href="#main">{base.nav.skip}</a>
    <header className="site-head">
      <div className="head-inner wrap">
        <a className="brand" href={home}><SquareMark /><span><strong>Construct</strong>{" "}<small lang="en">by Core Initiative</small></span></a>
        <nav className="main-nav" aria-label="Construct">
          <a href="#scope">{c.labels.scope}</a>
          <a href="#process">{c.labels.process}</a>
          <a href="#questions">{c.labels.faq}</a>
        </nav>
        <div className="head-actions">
          <LanguageSwitcher locale={locale} label={base.nav.language} paths={servicePaths(id)} />
          <a className="head-contact" href="#contact">{c.labels.contact}</a>
        </div>
      </div>
    </header>
    <main id="main" tabIndex={-1}>
      <section className={`${styles.hero} wrap`} id="top" aria-labelledby="service-title">
        <nav className={styles.breadcrumb} aria-label={c.labels.breadcrumb}>
          <ol><li><a href={home}>{c.labels.home}</a></li><li aria-current="page">{c.labels.service}</li></ol>
        </nav>
        <div className={styles.heroCopy}>
          <p className="eyebrow">{c.hero.eyebrow}</p>
          <h1 id="service-title">{c.hero.title}</h1>
          <p className={styles.lead}>{c.hero.text}</p>
          <div className="hero-actions"><a className="button button-dark" href="#contact">{c.hero.primary}</a><a className="text-link" href="#process">{c.hero.secondary}</a></div>
        </div>
        {id === "webshop" ? <CommerceStudy note={base.instrument.note} /> : <div className={styles.blueprint} aria-hidden="true">
          <div className={styles.blueprintGrid} />
          <div className={styles.blueprintOrbit} />
          <div className={styles.blueprintStack}>
            <div className={styles.backPlane} />
            <div className={styles.middlePlane}><i /><i /><i /></div>
            <div className={styles.frontPlane}>
              <div className={styles.browserLine}><span /><i /><i /><i /></div>
              <div className={styles.browserBody}><div className={styles.browserType}><i /><i /><i /><b /></div><div className={styles.browserSquare}><span /></div></div>
              <div className={styles.browserTiles}><span /><span /><span /></div>
            </div>
            <div className={styles.focusPlane} />
          </div>
          <span className={styles.coordinate}>01 / C</span>
        </div>}
        <a className={styles.signature} href="#core"><Seed />{c.hero.signature}</a>
      </section>

      <section className={`${styles.audience} wrap`} aria-labelledby="audience-title">
        <h2 id="audience-title">{c.audience.title}</h2>
        <div className={styles.prose}>{c.audience.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
      </section>

      <div className={styles.dark}>
        <section className={`${styles.scope} wrap section-space`} id="scope" aria-labelledby="scope-title">
          <div className={styles.sectionHeading}><p className="eyebrow">{c.labels.scope}</p><h2 id="scope-title">{c.scope.title}</h2></div>
          <div className={styles.scopeGrid}>{c.scope.items.map((item, index) => <article key={item.title}>
            <span className={styles.scopeNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}<i /></span>
            <h3>{item.title}</h3><p>{item.text}</p>
          </article>)}</div>
        </section>

        <section className={`${styles.process} wrap section-space`} id="process" aria-labelledby="process-title">
          <div className={styles.sectionHeading}><p className="eyebrow">{c.labels.process}</p><h2 id="process-title">{c.process.title}</h2></div>
          <ol className={styles.steps}>{c.process.items.map(item => <li key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
        </section>
      </div>

      <section className={`${styles.work} wrap section-space`} id="work" aria-labelledby="work-title">
        <div className={styles.workIntro}><div className={styles.sectionHeading}><p className="eyebrow">{c.labels.work}</p><h2 id="work-title">{c.work.title}</h2></div><p>{c.work.text}</p></div>
        <div className={styles.workGrid}>
          <a className={styles.constructCard} href={home}>
            <div className={styles.cardArt} aria-hidden="true"><div className={styles.miniSquare}><span /></div><div className={styles.cardGrid} /></div>
            <div className={styles.cardCaption}><h3>Construct</h3><span>{c.work.links[0]}</span></div>
          </a>
          <a className={styles.cookieCard} href={`${brands.cookie.origin}/${locale}`}>
            <div className={styles.cardArt} aria-hidden="true"><svg className={styles.petal} viewBox="0 0 200 200" fill="none">{Array.from({ length: 8 }, (_, i) => <ellipse key={i} cx="100" cy="65" rx="20" ry="43" fill="currentColor" transform={`rotate(${i * 45} 100 100)`} />)}<circle cx="100" cy="100" r="13" fill="#f3c7c9" /></svg></div>
            <div className={styles.cardCaption}><h3>Cookie</h3><span>{c.work.links[1]}</span></div>
          </a>
        </div>
        <p className={styles.workNote}>{c.work.note}</p>
      </section>

      <section className={`${styles.family} wrap section-space`} id="core" aria-labelledby="core-title">
        <div className={styles.familyMark} aria-hidden="true"><Seed /></div>
        <div className={styles.familyCopy}><p className="eyebrow">{c.labels.family}</p><h2 id="core-title">{c.family.title}</h2><div className={styles.prose}>{c.family.paragraphs.map(p => <p key={p}>{p}</p>)}</div>
          <div className={styles.storyLink}><p className="eyebrow">{story.label}</p><h3>{story.title}</h3><p>{story.text}</p><a href={`${coreOrigin}${familyStoryPath(locale)}`}>{story.link}</a></div>
          <nav className={styles.familyLinks} aria-label={c.labels.family}><a href={`${brands.core.origin}/${locale}`}>{c.labels.core}</a><a href={`${brands.cookie.origin}/${locale}`}>Cookie</a><a href={`${brands.tool.origin}/${locale}`}>Tool</a></nav>
        </div>
      </section>

      <aside className={`${styles.guideTeaser} wrap`} aria-labelledby="preparation-title">
        <div><p className="eyebrow">{preparation.labels.name}</p><h2 id="preparation-title">{preparation.teaser.title}</h2><p>{preparation.teaser.text}</p>{id === "website" && <a className={styles.decisionLink} href={websiteDecisionPath(locale)}>{websiteDecisionContent[locale].related.link}</a>}</div>
        <a className="button button-dark" href={preparationGuidePath(locale)}>{preparation.teaser.link}</a>
      </aside>

      <section className={`${styles.questions} wrap section-space`} id="questions" aria-labelledby="questions-title">
        <div className={styles.sectionHeading}><p className="eyebrow">{c.labels.faq}</p><h2 id="questions-title">{c.faq.title}</h2></div>
        <div className={styles.faqList}>{c.faq.items.map(item => <details key={item.question}><summary>{item.question}<span aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div>
      </section>

      <nav className={`${styles.related} wrap`} aria-label={relatedServiceLabels[locale]}>
        <p className="eyebrow">{relatedServiceLabels[locale]}</p>
        {serviceIds.filter(other => other !== id).map(other => <a key={other} href={servicePath(other, locale)}>{serviceContent[other][locale].labels.service}</a>)}
      </nav>

      <section className={`contact section-space wrap ${styles.contact}`} id="contact" aria-labelledby="contact-title">
        <div className="contact-intro"><p className="eyebrow">{c.labels.contactEyebrow}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.text}</p><a className="contact-address" href={`mailto:${email}`}>{email}</a></div>
        <ContactForm copy={contactCopy} email={email} locale={locale} />
      </section>
    </main>
    <ElasticFooter><footer className="site-footer wrap"><div className="footer-top"><p>{base.footer.line}</p><a href="#top">{base.footer.top}</a></div><div className="footer-wordmark" aria-hidden="true">Construct<span /></div><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Core Initiative</a><span>Web & e-commerce</span><span>© {new Date().getFullYear()} Construct</span></div></footer></ElasticFooter>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
  </div>;
}
