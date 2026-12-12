import type { Locale } from "@core-initiative/common/config";

export const preparationGuideSlugs: Record<Locale, string> = {
  nl: "website-webshop-voorbereiden",
  en: "website-webshop-preparation",
  tr: "web-sitesi-eticaret-hazirlik",
};

export function preparationGuidePath(locale: Locale) {
  return `/${locale}/guides/${preparationGuideSlugs[locale]}`;
}

export const preparationGuidePaths: Record<Locale, string> = {
  nl: preparationGuidePath("nl"),
  en: preparationGuidePath("en"),
  tr: preparationGuidePath("tr"),
};
