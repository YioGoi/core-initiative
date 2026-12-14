import type { Locale } from "@core-initiative/common/config";

export const websiteDecisionSlugs: Record<Locale, string> = {
  nl: "zelf-website-maken-of-laten-maken",
  en: "build-your-own-website-or-hire",
  tr: "web-sitesini-kendin-yapmak-mi-yaptirmak-mi",
};
export function websiteDecisionPath(locale: Locale) {
  return `/${locale}/guides/${websiteDecisionSlugs[locale]}`;
}
export const websiteDecisionPaths: Record<Locale, string> = {
  nl: websiteDecisionPath("nl"), en: websiteDecisionPath("en"), tr: websiteDecisionPath("tr"),
};
