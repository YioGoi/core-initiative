import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale } from "@core-initiative/common/config";
import { content } from "@/lib/content";

export const dynamic="force-static";
const size={width:1200,height:630};
const font=readFile(join(process.cwd(),"src/app/fonts/SharingMono.ttf"));
export async function generateImageMetadata({params}:{params:{locale:string}|Promise<{locale:string}>}){
  const candidate=(await params).locale;
  // Image ID collection can precede parent locale parameters.
  const locale=isLocale(candidate)?candidate:defaultLocale;
  return [{id:"share",alt:`${content[locale].hero.title.join(" ")} — Reflection by Core Initiative`,size,contentType:"image/png"}];
}
export default async function ShareImage({params}:{params:Promise<{locale:string}>}){
  const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
  return new ImageResponse(<div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:"45px 60px",background:"#f2c94c",color:"#24211d",fontFamily:"Sharing Mono"}}><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:47,letterSpacing:-4}}>reflection</span><span style={{fontSize:17}}>by Core Initiative</span></div><div style={{display:"flex",flexDirection:"column",fontSize:62,lineHeight:1.2,letterSpacing:-4,marginTop:85,maxWidth:1050}}>{c.hero.title.map(line=><div key={line}>{line}</div>)}</div><div style={{display:"flex",marginTop:"auto",paddingTop:22,borderTop:"1px solid #6c592c",fontSize:17}}>{c.hero.label}</div><svg style={{position:"absolute",right:65,top:150}} width="220" height="160" viewBox="0 0 220 160" fill="none"><path d="M20 70c30 0 30-58 90-58s60 58 90 58M20 94c30 0 30 55 90 55s60-55 90-55M0 82h220" stroke="#24211d" strokeWidth="1.5"/></svg></div>,{...size,fonts:[{name:"Sharing Mono",data:await font,weight:400}]});
}
