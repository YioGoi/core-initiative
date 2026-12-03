import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { defaultLocale, isLocale } from "@core-initiative/common/config";
import { content } from "@/lib/content";

export const dynamic = "force-static";
const size = { width: 1200, height: 630 };
const font = readFile(join(process.cwd(), "src/app/fonts/SharingMono.ttf"));
export async function generateImageMetadata({ params }: { params: { locale: string } | Promise<{ locale: string }> }) {
  const candidate = (await params).locale;
  // Image ID collection can precede the parent locale parameters.
  const locale = isLocale(candidate) ? candidate : defaultLocale;
  return [{ id: "share", alt: `${content[locale].hero.title.join(" ")} — Agent by Core Initiative`, size, contentType: "image/png" }];
}
export default async function ShareImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = content[locale];
  return new ImageResponse(<div style={{ display:"flex", flexDirection:"column", width:"100%", height:"100%", background:"#edf2ef", color:"#102e32", padding:"45px 60px", fontFamily:"Sharing Mono" }}>
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", fontSize:18 }}><span style={{ fontSize:52, letterSpacing:-5 }}>agent</span><span>by Core Initiative</span></div>
    <div style={{ display:"flex", flexDirection:"column", marginTop:48, maxWidth:780, fontSize:62, lineHeight:1.13, letterSpacing:-3 }}>{c.hero.title.map((line,i)=><div key={line} style={{ color:i===1?"#447467":"#102e32" }}>{line}</div>)}</div>
    <div style={{ display:"flex", marginTop:"auto", paddingTop:20, borderTop:"1px solid #a9bfb2", fontSize:17 }}>{c.hero.eyebrow}</div>
    <div style={{ display:"flex", position:"absolute", top:182, right:75, width:200, height:270 }}><svg width="200" height="270" viewBox="0 0 200 270"><path d="m10 50 72-40v210l-72 40z" fill="#a9cdc3"/><path d="m110 50 72-40v210l-72 40z" fill="#102e32"/><path d="M94 35h3v200h-3z" fill="#f0643b"/></svg></div>
  </div>,{...size,fonts:[{name:"Sharing Mono",data:await font,weight:400}]});
}
