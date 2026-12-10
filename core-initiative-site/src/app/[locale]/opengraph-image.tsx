import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {ImageResponse} from "next/og";
import {notFound} from "next/navigation";
import {defaultLocale,isLocale} from "@core-initiative/common/config";
import {content} from "@/lib/content";
export const dynamic="force-static";
const size={width:1200,height:630};
const font=readFile(join(process.cwd(),"src/app/fonts/SharingMono.ttf"));
export async function generateImageMetadata({params}:{params:{locale:string}|Promise<{locale:string}>}){
 const candidate=(await params).locale,locale=isLocale(candidate)?candidate:defaultLocale;
 return [{id:"share",alt:`${content[locale].hero.title.join(" ")} — Core Initiative`,size,contentType:"image/png"}];
}
export default async function ShareImage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#090c10",color:"#edf0e9",padding:"48px 60px",fontFamily:"Sharing Mono"}}>
  <svg width="450" height="450" viewBox="-150 -150 300 300" style={{position:"absolute",right:-5,top:65}}><g fill="none" stroke="#8195a3" strokeWidth=".6" opacity=".55"><circle r="65"/>{Array.from({length:6},(_,i)=><circle key={i} cx={Math.cos(i*Math.PI/3)*65} cy={Math.sin(i*Math.PI/3)*65} r="65"/>)}</g>{Array.from({length:6},(_,i)=><path key={i} d="M0-94C45-65 48-27 0 0-23-40-26-68 0-94Z" transform={`rotate(${i*60})`} fill={["#d7e1df","#b3c5c6","#8a9eae","#62717e","#a6b0bd","#bec6d3"][i]}/>)}<path d="m0-26 24 13v26l-24 13-24-13v-26Z" fill="#d5dedb"/></svg>
  <div style={{display:"flex",fontSize:25,letterSpacing:1}}>CORE INITIATIVE</div>
  <div style={{display:"flex",flexDirection:"column",marginTop:95,maxWidth:950,fontSize:66,lineHeight:1.13,letterSpacing:-4}}>{c.hero.title.map((line,i)=><div key={line} style={{color:i===1?"#a4b3bd":"#edf0e9"}}>{line}</div>)}</div>
  <div style={{display:"flex",marginTop:"auto",fontSize:18,color:"#b7c7cf"}}>Art · Craft · Design · Software</div>
 </div>,{...size,fonts:[{name:"Sharing Mono",data:await font,weight:400}]});
}
