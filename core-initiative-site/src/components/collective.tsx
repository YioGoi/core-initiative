"use client";
import {useId,useState,type CSSProperties} from "react";
import {brands,type Locale} from "@core-initiative/common/config";
import type {CoreCopy} from "@/lib/content";
import {CoreMark,SeedGeometry,BrandGlyph} from "./marks";
const entries=[brands.construct,brands.cookie,brands.tool,brands.agent,brands.reflection,brands.spoon];
import {brandColours} from "@/lib/identity";
export function Collective({copy,locale}:{copy:CoreCopy["collective"];locale:Locale}){
 const [active,setActive]=useState(0),id=useId();
 return <div className="collective-explorer" style={{"--active-colour":brandColours[active]} as CSSProperties}>
  <div className="constellation" role="group" aria-label={copy.choose}>
   <div className="constellation-field" aria-hidden="true"><SeedGeometry/><div className="map-halo"/><CoreMark/></div>
   {copy.items.map((item,i)=><button type="button" key={item.name} className={`orbit orbit-${i}`} aria-pressed={active===i} aria-controls={`${id}-panel-${i}`} onClick={()=>setActive(i)} style={{"--brand":brandColours[i]} as CSSProperties}><span className="orbit-glyph"><BrandGlyph kind={i}/></span><span className="orbit-name">{item.name}</span><small>{item.focus}</small></button>)}
  </div>
  <div className="studio-detail" aria-live="polite" aria-atomic="true">{copy.items.map((item,i)=><article key={item.name} id={`${id}-panel-${i}`} hidden={active!==i} aria-labelledby={`${id}-title-${i}`}>
   <p className="eyebrow">{item.focus}</p><h3 id={`${id}-title-${i}`}>{item.name}<span>.</span></h3><p className="studio-description">{item.text}</p><ul>{item.tags.map(tag=><li key={tag}>{tag}</li>)}</ul><a href={`${entries[i].origin}/${locale}`} className="core-button light-button">{copy.enter}</a>
  </article>)}</div>
 </div>;
}
