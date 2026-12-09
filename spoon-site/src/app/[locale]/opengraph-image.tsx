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
 return [{id:"share",alt:`${content[locale].hero.title.join(" ")} — Spoon by Core Initiative`,size,contentType:"image/png"}];
}
export default async function ShareImage({params}:{params:Promise<{locale:string}>}){
 const {locale}=await params;if(!isLocale(locale))notFound();const c=content[locale];
 return new ImageResponse(<div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",padding:"45px 60px",background:"#f8f8ee",color:"#283c30",fontFamily:"Sharing Mono"}}><svg style={{position:"absolute",right:-50,bottom:-120}} width="620" height="470" viewBox="0 0 620 470"><circle cx="390" cy="210" r="180" fill="#ffda78"/><ellipse cx="280" cy="320" rx="290" ry="130" fill="#bcd1ac" transform="rotate(-22 280 320)"/><ellipse cx="480" cy="350" rx="230" ry="110" fill="#c2b9e8" transform="rotate(12 480 350)"/></svg><div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:58,letterSpacing:-5}}>spoon.</span><span style={{fontSize:18}}>by Core Initiative</span></div><div style={{display:"flex",flexDirection:"column",fontSize:65,lineHeight:1.16,letterSpacing:-4,marginTop:85,maxWidth:1020,position:"relative"}}>{c.hero.title.map(line=><div key={line}>{line}</div>)}</div><div style={{display:"flex",marginTop:"auto",fontSize:18,position:"relative"}}>{c.hero.label}</div></div>,{...size,fonts:[{name:"Sharing Mono",data:await font,weight:400}]});
}
