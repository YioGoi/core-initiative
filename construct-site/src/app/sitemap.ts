import type { MetadataRoute } from "next";
import { defaultLocale, locales } from "@core-initiative/common/config";
import { site } from "@/config/site";
import { websiteDecisionPath } from "@/lib/website-decision-paths";
import { preparationGuidePath } from "@/lib/preparation-guide-paths";
import { serviceIds, servicePath } from "@/lib/service-paths";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [(locale: (typeof locales)[number]) => `/${locale}`, ...serviceIds.map(id => (locale: (typeof locales)[number]) => servicePath(id, locale)), preparationGuidePath, websiteDecisionPath];
  return routes.flatMap(pathForLocale => locales.map(locale => ({
    url: new URL(pathForLocale(locale), site.origin).href,
    alternates: { languages: {
      ...Object.fromEntries(locales.map(language => [language, new URL(pathForLocale(language), site.origin).href])),
      "x-default": new URL(pathForLocale(defaultLocale), site.origin).href,
    } },
  })));
}
