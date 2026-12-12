import type { Locale } from "@core-initiative/common/config";

export const serviceIds = ["website", "webshop"] as const;
export type ServiceId = (typeof serviceIds)[number];

export const serviceSlugs: Record<ServiceId, Record<Locale, string>> = {
  website: { nl: "website-laten-maken", en: "website-design", tr: "web-sitesi-tasarimi" },
  webshop: { nl: "webshop-laten-maken", en: "ecommerce-website-design", tr: "e-ticaret-sitesi-tasarimi" },
};

export function servicePath(id: ServiceId, locale: Locale) {
  return `/${locale}/${serviceSlugs[id][locale]}`;
}

export function servicePaths(id: ServiceId): Record<Locale, string> {
  return {
    nl: servicePath(id, "nl"),
    en: servicePath(id, "en"),
    tr: servicePath(id, "tr"),
  };
}
