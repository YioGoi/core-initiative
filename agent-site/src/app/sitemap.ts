import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@core-initiative/common/config";
import { site } from "@/config/site";
import { businessServicePath } from "@/lib/business-service-paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const routeGroups = [
    Object.fromEntries(locales.map(locale => [locale, `/${locale}`])),
    Object.fromEntries(locales.map(locale => [locale, businessServicePath(locale)])),
  ];
  return routeGroups.flatMap(paths => locales.map(locale => ({
    url: `${site.origin}${paths[locale]}`,
    alternates: { languages: { ...Object.fromEntries(locales.map(language => [language, `${site.origin}${paths[language]}`])), "x-default": `${site.origin}${paths[defaultLocale]}` } },
  })));
}
