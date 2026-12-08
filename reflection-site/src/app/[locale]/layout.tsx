import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@core-initiative/common/config";
import { site } from "@/config/site";
import "../globals.css";

const display = localFont({ src:[{path:"../fonts/BodoniModa.woff2",style:"normal",weight:"400 900"},{path:"../fonts/BodoniModa-Italic.woff2",style:"italic",weight:"400 900"}], variable:"--font-display", display:"swap" });
const body = localFont({ src:"../fonts/PublicSans.woff2", variable:"--font-body", weight:"100 900", display:"swap" });
export const metadata: Metadata = { metadataBase:new URL(site.origin), icons:{icon:"/icon.svg"}, robots:{index:site.indexable,follow:site.indexable} };
export const dynamicParams = false;
export function generateStaticParams() { return locales.map(locale=>({locale})); }
export default async function RootLayout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}) {
  const {locale}=await params;
  if(!isLocale(locale))notFound();
  return <html lang={locale} className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
