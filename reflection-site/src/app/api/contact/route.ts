import { brands, locales } from "@core-initiative/common/config";
import { createContactHandler } from "@core-initiative/common/contact/server";

export const runtime = "nodejs";
export const POST = createContactHandler(
  { id: "reflection", ...brands.reflection, locales },
  () => process.env,
);
