import type { Locale } from "@core-initiative/common/config";
import { websiteServiceContent } from "./website-service-content";
import { webshopServiceContent } from "./webshop-service-content";
import type { ServiceId } from "./service-paths";
import type { ServiceCopy } from "./service-types";

export const serviceContent: Record<ServiceId, Record<Locale, ServiceCopy>> = {
  website: websiteServiceContent,
  webshop: webshopServiceContent,
};

export const relatedServiceLabels: Record<Locale, string> = {
  nl: "Ook van Construct",
  en: "Also from Construct",
  tr: "Construct’tan diğer hizmetler",
};
