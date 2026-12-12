import type { MetadataRoute } from "next";
import { defaultLocale, familyStoryPath, locales } from "@core-initiative/common/config";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [(locale: typeof defaultLocale) => `/${locale}`, familyStoryPath];
  return routes.flatMap(path => locales.map(locale => ({
    url: `${site.origin}${path(locale)}`,
    alternates: { languages: {
      ...Object.fromEntries(locales.map(language => [language, `${site.origin}${path(language)}`])),
      "x-default": `${site.origin}${path(defaultLocale)}`,
    } },
  })));
}
