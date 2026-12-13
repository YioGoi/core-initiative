import type { Locale } from "@core-initiative/common/config";

export const businessServiceSlugs: Record<Locale, string> = {
  nl: "ai-agents-voor-bedrijven",
  en: "ai-agents-for-business",
  tr: "isletmeler-icin-ai-agentlari",
};

export function businessServicePath(locale: Locale) {
  return `/${locale}/${businessServiceSlugs[locale]}`;
}

export const businessServicePaths: Record<Locale, string> = {
  nl: businessServicePath("nl"),
  en: businessServicePath("en"),
  tr: businessServicePath("tr"),
};
