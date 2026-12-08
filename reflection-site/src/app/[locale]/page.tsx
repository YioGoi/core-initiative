import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { brands, defaultLocale, isLocale, locales } from "@core-initiative/common/config";
import { content } from "@/lib/content";
import { site } from "@/config/site";
import { ReflectionMark, CoreMark } from "@/components/marks";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ContactForm } from "@/components/contact-form";
import { ScrollExperience } from "@/components/scroll-experience";
import { VisibilityStudy } from "@/components/visibility-study";
import { WaterFooter } from "@/components/water-footer";

type Props={params:Promise<{locale:string}>};
const ogLocales={nl:"nl_NL",en:"en_GB",tr:"tr_TR"};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
  return { title:c.meta.title,description:c.meta.description,
    alternates:{canonical:`${site.origin}/${locale}`,languages:{...Object.fromEntries(locales.map(l=>[l,`${site.origin}/${l}`])),"x-default":`${site.origin}/${defaultLocale}`}},
    openGraph:{title:c.meta.title,description:c.meta.description,siteName:"Reflection by Core Initiative",url:`${site.origin}/${locale}`,type:"website",locale:ogLocales[locale],alternateLocale:locales.filter(l=>l!==locale).map(l=>ogLocales[l])},
    twitter:{card:"summary_large_image",title:c.meta.title,description:c.meta.description},robots:{index:site.indexable,follow:site.indexable} };
}

export default async function Page({params}:Props){
  const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
  const family=[brands.cookie,brands.construct,brands.agent];const websiteId=`${site.origin}/#website`;
  const graph={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":websiteId,name:"Reflection",url:site.origin,inLanguage:[...locales],isPartOf:{"@type":"WebSite","@id":`${brands.core.origin}/#website`,name:"Core Initiative",url:brands.core.origin}},{"@type":"WebPage","@id":`${site.origin}/${locale}#page`,name:c.meta.title,description:c.meta.description,url:`${site.origin}/${locale}`,inLanguage:locale,isPartOf:{"@id":websiteId}}]};
  return <ScrollExperience>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}} />
    <a className="skip-link" href="#main">{c.skip}</a>
    <header className="site-header wrap" id="top"><a className="brand" href={`/${locale}`} aria-label="Reflection by Core Initiative"><ReflectionMark /><span>reflection</span></a><nav className="main-nav" aria-label={c.hero.label}><a href="#perspective">{c.nav[0]}</a><a href="#expertise">{c.nav[1]}</a><a href="#encounters">{c.nav[2]}</a></nav><div className="header-actions"><LanguageSwitcher locale={locale} label={c.language}/><a className="header-contact" href="#contact">{c.contactAction}</a></div></header>
    <main id="main" tabIndex={-1}>
      <section className="hero wrap" aria-labelledby="hero-title"><div className="hero-sun" aria-hidden="true"/><p className="eyebrow">{c.hero.label}</p><h1 id="hero-title">{c.hero.title[0]}<br/><em>{c.hero.title[1]}</em></h1><p className="hero-description">{c.hero.text}</p><a className="button" href="#contact">{c.hero.action}</a><div className="hero-baseline"><a className="core-signature" href={`${brands.core.origin}/${locale}`}><CoreMark/><span>Core Initiative<small>{c.hero.signature}</small></span></a><a className="explore-link" href="#in-the-light"><span className="horizon-mark" aria-hidden="true"/>{c.hero.explore}</a></div></section>

      <section className="landscape-sequence" id="in-the-light" data-scroll-scene aria-labelledby="landscape-title"><div className="landscape-stage" data-scroll-stage>
        <div className="landscape-environment" aria-hidden="true"><div className="landscape-far"><Image src="/images/reflection-landscape.webp" alt="" fill sizes="100vw" preload/></div><div className="landscape-shade"/><div className="light-sweep"/><div className="horizon-light"/><div className="near-mist"/><div className="water-rings"><i/><i/><i/></div><div className="landscape-foreground foreground-left"/><div className="landscape-foreground foreground-right"/></div>
        <div className="scene-topline wrap"><span>{c.scene.horizon}</span><ReflectionMark/><span>{c.scene.reflection}</span></div>
        <div className="product-shadow" aria-hidden="true"/><div className="product-reflection" aria-hidden="true"><Image src="/images/luma-arc.webp" alt="" fill sizes="(max-width:600px) 65vw, 32vw"/></div>
        <figure className="scene-product"><Image src="/images/luma-arc.webp" alt={c.scene.alt} fill sizes="(max-width:600px) 65vw, 32vw"/></figure>
        <div className="scene-copy"><p className="eyebrow">{c.scene.label}</p><h2 id="landscape-title">{c.scene.title[0]}<br/><em>{c.scene.title[1]}</em></h2></div>
        <div className="scene-brand"><span className="brand-hairline" aria-hidden="true"/><p className="luma-word">{c.scene.brand}</p><span>{c.scene.focus}</span></div>
        <div className="scene-bottom wrap"><span>{c.scene.product}</span><p>{c.scene.note}</p></div>
      </div></section>

      <section className="perspective wrap" id="perspective" aria-labelledby="perspective-title"><div><p className="eyebrow">{c.intro.label}</p><h2 id="perspective-title">{c.intro.title}</h2></div><div className="perspective-text"><p>{c.intro.text}</p><p className="perspective-foot">{c.intro.foot}</p><ReflectionMark/></div></section>

      <section className="services wrap" id="expertise" aria-labelledby="services-title"><div className="section-heading"><p className="eyebrow">{c.services.label}</p><h2 id="services-title">{c.services.title[0]}<br/><em>{c.services.title[1]}</em></h2></div><div className="service-list">{c.services.items.map((service,i)=><article className="service-row" key={service.title}><span className={`service-sign sign-${i}`} aria-hidden="true"><i/><i/><i/></span><div><p className="service-tag">{service.tag}</p><h3>{service.title}</h3></div><p>{service.text}</p></article>)}</div></section>

      <section className="ranking-sequence" data-scroll-scene aria-labelledby="ranking-title"><div className="ranking-stage wrap" data-scroll-stage><div className="rank-field" aria-hidden="true"><span>relevance</span><i/><i/><i/></div><div className="ranking-copy"><p className="eyebrow">{c.rank.label}</p><h2 id="ranking-title">{c.rank.title[0]}<br/><em>{c.rank.title[1]}</em></h2><p>{c.rank.text}</p><p className="rank-foot">{c.rank.result}</p></div><figure className="ranking-art"><div className="search-query"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><span>{c.rank.query}</span></div><div className="ranking-rows"><div className="ambient-result ambient-result-0" aria-hidden="true"><span/><p>{c.rank.generic[0]}</p><i/><i/></div><div className="ambient-result ambient-result-1" aria-hidden="true"><span/><p>{c.rank.generic[1]}</p><i/><i/></div><div className="featured-result"><div className="result-source"><ReflectionMark/><span>luma.example</span><small>{c.study.badge}</small></div><div className="result-content"><div><h3>{c.rank.selected}</h3><p>{c.rank.description}</p></div><div className="result-product" aria-hidden="true"><Image src="/images/luma-arc.webp" alt="" fill sizes="130px"/></div></div><span className="result-underline" aria-hidden="true"/></div></div><figcaption>{c.rank.foot}</figcaption></figure></div></section>

      <section className="encounters wrap" id="encounters" aria-labelledby="encounters-title"><div className="encounters-copy"><p className="eyebrow">{c.study.label}</p><h2 id="encounters-title">{c.study.title}</h2><p>{c.study.text}</p></div><VisibilityStudy copy={c.study}/></section>

      <section className="measure wrap" aria-labelledby="measure-title"><div className="measure-heading"><p className="eyebrow">{c.measure.label}</p><h2 id="measure-title">{c.measure.title}</h2><p>{c.measure.text}</p></div><div className="encounter-line"><ol>{c.measure.items.map((item,i)=><li className={`encounter-step encounter-${i}`} key={item}><span aria-hidden="true"/><p>{item}</p></li>)}</ol><p className="study-note">{c.measure.note}</p></div></section>

      <section className="family wrap" aria-labelledby="family-title"><div className="family-mark"><CoreMark/><p className="eyebrow">{c.family.label}</p></div><div className="family-copy"><h2 id="family-title">{c.family.title}</h2><p>{c.family.text}</p><div className="family-links">{c.family.links.map((brand,i)=><a href={`${family[i].origin}/${locale}`} key={brand.name}><span>{brand.name}</span><small>{brand.focus}</small></a>)}</div><a className="text-link" href={`${brands.core.origin}/${locale}`}>{c.family.core}</a><p className="study-note">{c.family.note}</p></div></section>

      <section className="contact wrap" id="contact" aria-labelledby="contact-title"><div className="contact-heading"><p className="eyebrow">{c.contact.label}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.description}</p><ReflectionMark/></div><ContactForm copy={c.contact} locale={locale}/></section>
    </main>
    <footer className="reflection-footer wrap"><div className="footer-top"><p>{c.footer.line}</p><a href="#top">{c.footer.back}</a></div><WaterFooter/><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Reflection by Core Initiative</a><span>{c.footer.rights}</span><span>{c.footer.prototype}</span></div></footer>
  </ScrollExperience>;
}
