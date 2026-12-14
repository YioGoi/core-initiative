import { brands, familyStoryPath, type Locale } from "@core-initiative/common/config";
import { ElasticFooter } from "@/components/elastic-footer";
import { LanguageSwitcher } from "@/components/language-switcher";
import { SquareMark } from "@/components/marks";
import { site } from "@/config/site";
import { content } from "@/lib/content";
import { preparationGuidePath } from "@/lib/preparation-guide-paths";
import { servicePath } from "@/lib/service-paths";
import { websiteDecisionContent } from "@/lib/website-decision-content";
import { websiteDecisionPath, websiteDecisionPaths } from "@/lib/website-decision-paths";
import guide from "@/app/[locale]/guides/[guide]/preparation-guide.module.css";
import styles from "./website-decision-guide.module.css";

export function WebsiteDecisionGuide({ locale }: { locale: Locale }) {
  const c = websiteDecisionContent[locale];
  const base = content[locale];
  const home = `/${locale}`;
  const url = new URL(websiteDecisionPath(locale), site.origin).href;
  const studioId = `${site.origin}/#studio`;
  const sections = [
    { id: "routes", label: c.labels.routes }, { id: "comparison", label: c.labels.comparison },
    { id: "after-launch", label: c.labels.care }, { id: "visibility", label: c.labels.visibility },
    { id: "questions", label: c.labels.questions },
  ];
  const schema = { "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", "@id": studioId, name: site.name, url: site.origin, parentOrganization: { "@type": "Organization", name: brands.core.name, url: brands.core.origin } },
    { "@type": "WebSite", "@id": `${site.origin}/#website`, url: site.origin, name: site.name, publisher: { "@id": studioId } },
    { "@type": "WebPage", "@id": `${url}#webpage`, url, name: c.meta.title, description: c.meta.description, inLanguage: locale, isPartOf: { "@id": `${site.origin}/#website` }, mainEntity: { "@id": `${url}#article` }, breadcrumb: { "@id": `${url}#breadcrumb` } },
    { "@type": "Article", "@id": `${url}#article`, headline: c.hero.title, description: c.meta.description, url, inLanguage: locale, author: { "@id": studioId }, publisher: { "@id": studioId }, mainEntityOfPage: { "@id": `${url}#webpage` } },
    { "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`, itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: new URL(home, site.origin).href },
      { "@type": "ListItem", position: 2, name: c.labels.name, item: url },
    ] },
  ] };
  return <div className={`construct-experience ${guide.page}`}>
    <a className="skip-link" href="#main">{base.nav.skip}</a>
    <header className="site-head"><div className="head-inner wrap">
      <a className="brand" href={home}><SquareMark /><span><strong>Construct</strong>{" "}<small lang="en">by Core Initiative</small></span></a>
      <nav className="main-nav" aria-label="Construct"><a href="#routes">{c.labels.routes}</a><a href="#comparison">{c.labels.comparison}</a></nav>
      <div className="head-actions"><LanguageSwitcher locale={locale} label={base.nav.language} paths={websiteDecisionPaths} /><a className="head-contact" href="#next-step">{c.labels.contact}</a></div>
    </div></header>
    <main id="main" tabIndex={-1}>
      <section className={`${guide.hero} ${styles.hero} wrap`} id="top" aria-labelledby="guide-title">
        <nav className={guide.breadcrumb} aria-label={c.labels.breadcrumb}><ol><li><a href={home}>{c.labels.home}</a></li><li aria-current="page">{c.labels.name}</li></ol></nav>
        <div className={guide.heroCopy}><p className="eyebrow">{c.hero.eyebrow}</p><h1 id="guide-title">{c.hero.title}</h1><p className={guide.intro}>{c.hero.intro}</p><a className="button button-dark" href="#comparison">{c.hero.action}</a></div>
        <div className={styles.routeStudy} aria-hidden="true"><div className={styles.routeGrid} />{[0,1,2].map(i => <div className={styles.routeTile} key={i}><span>0{i + 1}</span><i /><b /></div>)}<span className={styles.junction} /></div>
        <p className={guide.note}>{c.hero.note}</p>
      </section>
      <section className={`${styles.answer} wrap`} aria-labelledby="answer-title"><h2 id="answer-title">{c.answer.title}</h2><p>{c.answer.text}</p></section>
      <div className={`${guide.layout} wrap`}>
        <aside className={guide.contents}><nav aria-label={c.labels.contents}><p className="eyebrow">{c.labels.contents}</p><ol>{sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>)}</ol></nav></aside>
        <article className={guide.article} aria-labelledby="guide-title">
          <section className={guide.chapter} id="routes" aria-labelledby="routes-title"><p className="eyebrow">01 / Construct</p><h2 id="routes-title">{c.routes.title}</h2><div className={styles.routes}>{c.routes.items.map((item, index) => <section className={guide.topic} aria-labelledby={`route-${index}`} key={item.title}><span className={styles.index} aria-hidden="true">0{index + 1}</span><h3 id={`route-${index}`}>{item.title}</h3><p>{item.text}</p><ul>{item.points.map(point => <li key={point}>{point}</li>)}</ul></section>)}</div></section>
          <section className={guide.chapter} id="comparison" aria-labelledby="comparison-title"><p className="eyebrow">02 / Construct</p><h2 id="comparison-title">{c.comparison.title}</h2><p className={guide.chapterIntro}>{c.comparison.intro}</p><div className={styles.tableRegion} role="region" aria-label={c.labels.table} tabIndex={0}><table><caption className="sr-only">{c.labels.table}</caption><thead><tr>{c.comparison.columns.map(column => <th scope="col" key={column}>{column}</th>)}</tr></thead><tbody>{c.comparison.rows.map(([heading, ...cells]) => <tr key={heading}><th scope="row">{heading}</th>{cells.map((cell, index) => <td key={index}>{cell}</td>)}</tr>)}</tbody></table></div></section>
          <section className={guide.chapter} id="after-launch" aria-labelledby="care-title"><p className="eyebrow">03 / Construct</p><h2 id="care-title">{c.care.title}</h2><p className={guide.chapterIntro}>{c.care.intro}</p>{c.care.items.map(item => <section className={guide.topic} key={item.title}><h3>{item.title}</h3><p>{item.text}</p></section>)}</section>
          <section className={`${guide.chapter} ${styles.visibility}`} id="visibility" aria-labelledby="visibility-title"><p className="eyebrow">04 / Construct</p><h2 id="visibility-title">{c.visibility.title}</h2><p>{c.visibility.text}</p><p>{c.visibility.note}</p><a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content">{c.visibility.source}</a></section>
          <aside className={styles.practice} aria-labelledby="practice-title"><h3 id="practice-title">{c.practice.title}</h3><p>{c.practice.text}</p><a href={`${brands.core.origin}${familyStoryPath(locale)}`}>{c.practice.link}</a></aside>
          <section className={`${guide.chapter} ${styles.faq}`} id="questions" aria-labelledby="questions-title"><p className="eyebrow">05 / Construct</p><h2 id="questions-title">{c.faq.title}</h2>{c.faq.items.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
        </article>
      </div>
      <section className={`${guide.next} wrap`} id="next-step" aria-labelledby="next-title"><p className="eyebrow">{c.labels.next}</p><h2 id="next-title">{c.next.title}</h2><p>{c.next.text}</p><div className={guide.serviceLinks}><a href={servicePath("website",locale)}><h3>{c.next.website}</h3></a><a href={servicePath("webshop",locale)}><h3>{c.next.webshop}</h3></a></div><a className={styles.preparation} href={preparationGuidePath(locale)}>{c.next.prepare}</a><a className={guide.email} href="mailto:construct@coreinitiative.nl">construct@coreinitiative.nl</a></section>
    </main>
    <ElasticFooter><footer className="site-footer wrap"><div className="footer-top"><p>{base.footer.line}</p><a href="#top">{base.footer.top}</a></div><div className="footer-wordmark" aria-hidden="true">Construct<span /></div><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Core Initiative</a><span>Web & e-commerce</span><span>© {new Date().getFullYear()} Construct</span></div></footer></ElasticFooter>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g,"\\u003c") }} />
  </div>;
}
