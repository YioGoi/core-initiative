import type {Metadata} from "next";
import Image from "next/image";
import {notFound} from "next/navigation";
import {brands,defaultLocale,isLocale,locales} from "@core-initiative/common/config";
import {content} from "@/lib/content";
import {site} from "@/config/site";
import {SpoonMark,CoreMark,Spark} from "@/components/marks";
import {LanguageSwitcher} from "@/components/language-switcher";
import {ContactForm} from "@/components/contact-form";
import {MotionExperience} from "@/components/motion-experience";
import {LightPlayground} from "@/components/light-playground";
import {StudyArt} from "@/components/study-art";
import {SunsetFooter} from "@/components/sunset-footer";

type Props={params:Promise<{locale:string}>};
const ogLocales={nl:"nl_NL",en:"en_GB",tr:"tr_TR"};
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
  return {title:c.meta.title,description:c.meta.description,
    alternates:{canonical:`${site.origin}/${locale}`,languages:{...Object.fromEntries(locales.map(l=>[l,`${site.origin}/${l}`])),"x-default":`${site.origin}/${defaultLocale}`}},
    openGraph:{title:c.meta.title,description:c.meta.description,siteName:"Spoon by Core Initiative",url:`${site.origin}/${locale}`,type:"website",locale:ogLocales[locale],alternateLocale:locales.filter(l=>l!==locale).map(l=>ogLocales[l])},
    twitter:{card:"summary_large_image",title:c.meta.title,description:c.meta.description},robots:{index:site.indexable,follow:site.indexable}};
}
export default async function Page({params}:Props){
  const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale],family=[brands.cookie,brands.tool,brands.agent];
  const graph={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":`${site.origin}/#website`,name:"Spoon",url:site.origin,inLanguage:[...locales],isPartOf:{"@type":"WebSite","@id":`${brands.core.origin}/#website`,name:"Core Initiative",url:brands.core.origin}},{"@type":"WebPage","@id":`${site.origin}/${locale}#page`,name:c.meta.title,description:c.meta.description,url:`${site.origin}/${locale}`,inLanguage:locale,isPartOf:{"@id":`${site.origin}/#website`}}]};
  return <MotionExperience>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/>
    <a className="skip-link" href="#main">{c.skip}</a>
    <header className="site-header wrap" id="top"><a className="brand" href={`/${locale}`} aria-label="Spoon by Core Initiative"><SpoonMark/><span>spoon</span></a><nav className="main-nav" aria-label={c.hero.label}><a href="#play">{c.nav[0]}</a><a href="#atelier">{c.nav[1]}</a></nav><div className="header-actions"><LanguageSwitcher locale={locale} label={c.language}/><a className="header-contact" href="#contact">{c.contactAction}</a></div></header>
    <main id="main" tabIndex={-1}>
      <section className="hero-sequence" data-motion-scene aria-labelledby="hero-title"><div className="hero-stage wrap" data-motion-stage>
        <div className="hero-environment" aria-hidden="true"><div className="hero-meadow"><Image src="/images/sunrise-meadow.webp" alt="" fill sizes="100vw" loading="eager"/></div><div className="morning-wash"/><div className="hero-radiance"/></div>
        <div className="hero-copy"><p className="eyebrow"><span className="little-sun" aria-hidden="true"/>{c.hero.label}</p><h1 id="hero-title">{c.hero.title.map(line=><span key={line}>{line}</span>)}</h1><p className="hero-description">{c.hero.text}</p><a className="button" href="#play">{c.hero.action}</a></div>
        <figure className="hero-object"><Image src="/images/prismatic-loop.webp" alt={c.hero.alt} fill sizes="(max-width:600px) 100vw, 58vw" loading="eager" fetchPriority="high"/><figcaption>{c.hero.caption}</figcaption></figure>
        <div className="light-chips" aria-hidden="true"><i/><i/><i/><Spark/></div>
        <div className="hero-baseline"><a className="core-signature" href={`${brands.core.origin}/${locale}`}><CoreMark/><span>Core Initiative<small>{c.hero.signature}</small></span></a><p>{c.hero.aside}</p></div>
      </div></section>
      <section className="intro wrap" aria-labelledby="intro-title"><p className="eyebrow">{c.intro.label}</p><div className="intro-body"><h2 id="intro-title">{c.intro.title}</h2><p>{c.intro.text}</p><Spark/></div></section>
      <section className="atelier wrap" id="atelier" aria-labelledby="atelier-title"><div className="section-heading"><p className="eyebrow">{c.atelier.label}</p><h2 id="atelier-title">{c.atelier.title[0]}<br/><span>{c.atelier.title[1]}</span></h2></div><div className="atelier-grid">{c.atelier.items.map((item,i)=><article className={`work-item work-${i}`} key={item.tag}><StudyArt kind={i}/><div className="work-description"><p className="eyebrow">{item.tag}</p><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div><p className="study-note">{c.atelier.note}</p></section>
      <section className="bend-sequence" data-motion-scene aria-labelledby="bend-title"><div className="bend-stage wrap" data-motion-stage><div className="bend-environment" aria-hidden="true"><div className="bend-sun"/><div className="colour-ribbon ribbon-one"/><div className="colour-ribbon ribbon-two"/><div className="bend-wash"/></div><div className="bend-copy"><p className="eyebrow">{c.bend.label}</p><h2 id="bend-title">{c.bend.title[0]}<br/><span>{c.bend.title[1]}</span></h2><p>{c.bend.text}</p></div><div className="bend-loop" aria-hidden="true"><Image src="/images/prismatic-loop.webp" alt="" fill sizes="(max-width:600px) 120vw, 65vw"/></div><p className="bend-caption">{c.bend.caption}</p></div></section>
      <section className="play-section wrap" id="play" aria-labelledby="play-title"><div className="play-heading"><div><p className="eyebrow">{c.play.label}</p><h2 id="play-title">{c.play.title[0]}<br/><span>{c.play.title[1]}</span></h2></div><p>{c.play.text}</p></div><LightPlayground copy={c.play}/></section>
      <section className="family wrap" aria-labelledby="family-title"><div className="family-origin"><CoreMark/><p className="eyebrow">{c.family.label}</p></div><div className="family-copy"><h2 id="family-title">{c.family.title}</h2><p>{c.family.text}</p><div className="family-links">{c.family.links.map((item,i)=><a href={`${family[i].origin}/${locale}`} key={item.name}><span>{item.name}</span><small>{item.focus}</small></a>)}</div><a className="text-link" href={`${brands.core.origin}/${locale}`}>{c.family.core}</a><p className="study-note">{c.family.note}</p></div></section>
      <section className="contact wrap" id="contact" aria-labelledby="contact-title"><div className="contact-heading"><p className="eyebrow">{c.contact.label}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.description}</p><SpoonMark/></div><ContactForm copy={c.contact} locale={locale}/></section>
    </main>
    <footer className="spoon-footer wrap"><div className="footer-top"><p>{c.footer.line}</p><a href="#top">{c.footer.back}</a></div><div className="footer-word" aria-hidden="true">spoon<span>.</span></div><SunsetFooter/><div className="footer-bottom"><a href={`${brands.core.origin}/${locale}`}>Spoon by Core Initiative</a><span>{c.footer.focus}</span><span>{c.footer.prototype}</span></div></footer>
  </MotionExperience>;
}
