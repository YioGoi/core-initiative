import type {Metadata} from "next";
import type {CSSProperties} from "react";
import {notFound} from "next/navigation";
import {brands,defaultLocale,familyStoryPath,isLocale,locales} from "@core-initiative/common/config";
import {site} from "@/config/site";
import {content} from "@/lib/content";
import {familyStoryContent} from "@/lib/family-story-content";
import {CoreMark,BrandGlyph} from "@/components/marks";
import {LanguageSwitcher} from "@/components/language-switcher";
import {ContactForm} from "@/components/contact-form";
import {Experience,MotionControl} from "@/components/experience";
import {CoreSculpture} from "@/components/core-sculpture";
import {Collective} from "@/components/collective";
import {brandColours} from "@/lib/identity";
import {CoreClosure} from "@/components/core-closure";

type Props={params:Promise<{locale:string}>};
const ogLocales={nl:"nl_NL",en:"en_GB",tr:"tr_TR"};
const studios=[brands.construct,brands.cookie,brands.tool,brands.agent,brands.reflection,brands.spoon];
const projects=["https://www.yigit-dogan.dev/projects#ai-team","https://www.yigit-dogan.dev/projects#mind-palace"];
export async function generateMetadata({params}:Props):Promise<Metadata>{
 const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
 return {title:c.meta.title,description:c.meta.description,
  alternates:{canonical:`${site.origin}/${locale}`,languages:{...Object.fromEntries(locales.map(l=>[l,`${site.origin}/${l}`])),"x-default":`${site.origin}/${defaultLocale}`}},
  openGraph:{title:c.meta.title,description:c.meta.description,siteName:site.name,url:`${site.origin}/${locale}`,type:"website",locale:ogLocales[locale],alternateLocale:locales.filter(l=>l!==locale).map(l=>ogLocales[l])},
  twitter:{card:"summary_large_image",title:c.meta.title,description:c.meta.description},robots:{index:site.indexable,follow:site.indexable}};
}
function ProjectStudy({kind}:{kind:number}){
 return <div className={`project-study ${kind===0?"ai-study":"palace-study"}`} aria-hidden="true">{kind===0?<><div className="ai-grid"/><svg viewBox="0 0 640 440"><g fill="none" stroke="#9eb4bf" strokeWidth="1"><path d="M320 84v95M135 285l185-106 185 106M135 285l80 80h210l80-80M320 179v186"/>{[[320,84],[135,285],[505,285],[215,365],[425,365]].map(([x,y])=><g key={`${x}-${y}`}><circle cx={x} cy={y} r="32"/><circle cx={x} cy={y} r="23" opacity=".3"/></g>)}</g><path d="m320 145 30 17v34l-30 17-30-17v-34Z" fill="#d5b29b"/><path d="m320 153 23 14v25l-23 13-23-13v-25Z" fill="#17232b"/><path d="M310 179h20m-10-10v20" stroke="#e8d1b3"/></svg><span>AI TEAM</span><div className="study-glint"/></>:<><div className="palace-floor"/><div className="palace-door"><i/><i/><i/><i/><i/><div className="palace-light"/></div><span>MIND PALACE</span></>}</div>;
}
export default async function Page({params}:Props){
 const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
 const graph={"@context":"https://schema.org","@graph":[{"@type":"WebSite","@id":`${site.origin}/#website`,name:site.name,url:site.origin,inLanguage:[...locales]},{"@type":"WebPage","@id":`${site.origin}/${locale}#page`,name:c.meta.title,description:c.meta.description,url:`${site.origin}/${locale}`,inLanguage:locale,isPartOf:{"@id":`${site.origin}/#website`}}]};
 return <Experience>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/>
  <a className="skip-link" href="#main">{c.skip}</a>
  <header className="site-header wrap" id="top"><a className="wordmark" href={`/${locale}`} aria-label="Core Initiative"><CoreMark/><span lang="en">CORE<br/>INITIATIVE</span></a><nav className="main-nav" aria-label={c.navigation}><a href="#collective">{c.nav[0]}</a><a href="#work">{c.nav[1]}</a></nav><div className="header-actions"><MotionControl copy={c.motion}/><LanguageSwitcher locale={locale} label={c.language}/><a className="header-contact" href="#contact">{c.contactAction}</a></div></header>
  <main id="main" tabIndex={-1}>
   <section className="formation" data-core-scene aria-labelledby="hero-title"><div className="formation-stage wrap" data-core-stage>
    <div className="formation-environment" aria-hidden="true"><div className="ambient-horizon"/><div className="hero-word">CORE</div><div className="constellation-dust">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*37.13)%100}%`,top:`${(i*19.73)%100}%`,opacity:.13+(i%4)*.08}}/>)}</div></div>
    <CoreSculpture/><div className="hero-shade" aria-hidden="true"/>
    <p className="hero-eyebrow eyebrow">{c.hero.label}</p><p className="hero-aside">{c.hero.aside}</p>
    <h1 id="hero-title">{c.hero.title.map(line=><span key={line}>{line}</span>)}</h1>
    <p className="hero-description">{c.hero.text}</p><a className="core-button hero-action" href="#collective">{c.hero.action}</a>
    <p className="formation-caption" aria-hidden="true">{c.collective.label}<span>{c.convergence.note}</span></p>
    <span className="hero-scroll" aria-hidden="true">{c.hero.scroll}<i/></span>
   </div></section>
   <section className="origin wrap" aria-labelledby="origin-title"><p className="eyebrow">{c.origin.label}</p><div className="origin-heading"><CoreMark/><h2 id="origin-title">{c.origin.title.map((line,i)=><span key={line} className={i===0?"muted-line":""}>{line}</span>)}</h2></div><div className="origin-bottom"><p>{c.origin.text}</p><span>{c.origin.note}</span></div></section>
   <section className="collective-section wrap" id="collective" aria-labelledby="collective-title"><div className="section-head"><div><p className="eyebrow">{c.collective.label}</p><h2 id="collective-title">{c.collective.title[0]}<br/><span>{c.collective.title[1]}</span></h2></div><p>{c.collective.text}</p></div><Collective copy={c.collective} locale={locale}/><p className="publication-note">{c.collective.note}</p></section>
   <aside className="family-story-teaser wrap" aria-labelledby="story-teaser-title"><div><p className="eyebrow">{familyStoryContent[locale].name}</p><h2 id="story-teaser-title">{familyStoryContent[locale].teaser.title}</h2><p>{familyStoryContent[locale].teaser.text}</p></div><a className="core-button" href={familyStoryPath(locale)}>{familyStoryContent[locale].teaser.link}</a></aside>
   <section className="convergence" data-core-scene aria-labelledby="convergence-title"><div className="convergence-stage wrap" data-core-stage>
    <div className="convergence-depth" aria-hidden="true"><div className="convergence-orbit"/>{brandColours.map((colour,i)=><div className="convergence-petal" key={colour} style={{"--i":i,"--petal":colour} as CSSProperties}><BrandGlyph kind={i}/></div>)}<CoreMark/></div>
    <div className="convergence-copy"><p className="eyebrow">{c.convergence.label}</p><h2 id="convergence-title">{c.convergence.title[0]}<br/>{c.convergence.title[1]}</h2><p>{c.convergence.text}</p></div>
    <p className="convergence-result">{c.convergence.result}</p><p className="convergence-note">{c.convergence.note}</p>
   </div></section>
   <section className="work-section wrap" id="work" aria-labelledby="work-title"><div className="section-head"><div><p className="eyebrow">{c.work.label}</p><h2 id="work-title">{c.work.title[0]}<br/><span>{c.work.title[1]}</span></h2></div><p>{c.work.text}</p></div><div className="project-grid">{c.work.items.map((item,i)=><article className="project" key={item.name}><a className="project-art-link" href={projects[i]} aria-label={`${item.name} — ${c.work.more}`}><ProjectStudy kind={i}/></a><div className="project-heading"><h3>{item.name}</h3><span>{item.category}</span></div><p>{item.text}</p><div className="project-meta"><span>{item.status}</span><a href={projects[i]}>{c.work.more}</a></div></article>)}</div><div className="work-notes"><p>{c.work.by}</p><p>{c.work.artNote}</p></div></section>
   <section className="contact wrap" id="contact" aria-labelledby="contact-title"><div className="contact-heading"><p className="eyebrow">{c.contact.label}</p><h2 id="contact-title">{c.contact.title}</h2><p>{c.contact.description}</p><CoreMark/></div><ContactForm copy={c.contact} locale={locale}/></section>
  </main>
  <footer className="core-footer wrap"><div className="footer-intro"><p>{c.footer.line}</p><a href="#top">{c.footer.back}</a></div><div className="footer-word" aria-hidden="true">CORE<CoreMark/></div><nav className="footer-studios" aria-label={c.collective.choose}>{studios.map(studio=><a href={`${studio.origin}/${locale}`} key={studio.name}>{studio.name}</a>)}</nav><CoreClosure/><div className="footer-bottom"><span>Core Initiative</span><span>{c.footer.focus}</span><span>{c.footer.prototype}</span></div></footer>
 </Experience>;
}
