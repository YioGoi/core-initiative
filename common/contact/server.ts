import type { BrandId } from "../config/index";

type Environment = Record<string, string | undefined>;
type Brand = { id: BrandId; name: string; origin: string; locales: readonly string[] };
type Dependencies = { fetch?: typeof fetch };
const MAX_BYTES = 24_000;
const emailPattern = /^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9.-]*[A-Za-z0-9])?\.[A-Za-z]{2,63}$/;
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const response = (status: number, code: string, reference?: string) => Response.json(
  { ok: status === 202, code, ...(reference ? { reference } : {}) },
  { status, headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" } },
);
const validEmail = (value: string) => value.length <= 254 && emailPattern.test(value);
const singleLine = (value: string) => !/[\r\n\u0000-\u001f\u007f]/.test(value);

async function readJson(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) throw new Error("invalid");
  let length = 0;
  const parts: Uint8Array[] = [];
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > MAX_BYTES) { await reader.cancel(); throw new Error("too_large"); }
      parts.push(value);
    }
  } finally { reader.releaseLock(); }
  const bytes = new Uint8Array(length);
  let position = 0;
  for (const part of parts) { bytes.set(part, position); position += part.byteLength; }
  return JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
}

/** Server-only entry point: brands and recipient routing come from deployment configuration. */
export function createContactHandler(brand: Brand, environment: () => Environment, dependencies: Dependencies = {}) {
  const send = dependencies.fetch ?? fetch;
  return async function POST(request: Request): Promise<Response> {
    if (request.method !== "POST") return response(405, "method");
    const env = environment();
    const key = env.RESEND_API_KEY?.trim(), from = env.CONTACT_FROM?.trim(), to = env.CONTACT_TO?.trim();
    const secret = env.TURNSTILE_SECRET_KEY?.trim();
    if (env.NEXT_PUBLIC_CONTACT_DELIVERY !== "enabled" || !key || !from || !to || !secret
      || !validEmail(from) || !validEmail(to)
      || (env.VERCEL_ENV === "preview" && env.CONTACT_ALLOW_PREVIEW !== "true")) return response(503, "unavailable");
    const origin = request.headers.get("origin");
    let source: URL;
    try {
      if (!origin || origin === "null") return response(403, "origin");
      source = new URL(origin);
      if (source.origin !== origin || !["http:", "https:"].includes(source.protocol)) return response(403, "origin");
      const configured = new URL(env.NEXT_PUBLIC_SITE_ORIGIN || brand.origin);
      if (configured.username || configured.password || configured.pathname !== "/" || configured.search || configured.hash) return response(503, "unavailable");
      const endpoint = new URL(request.url);
      const local = env.NODE_ENV === "development" && ["localhost", "127.0.0.1", "[::1]"].includes(endpoint.hostname) && origin === endpoint.origin;
      if (origin !== configured.origin && !local) return response(403, "origin");
    } catch { return response(403, "origin"); }
    if (request.headers.get("sec-fetch-site") === "cross-site") return response(403, "origin");
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json"
      || (request.headers.has("content-encoding") && request.headers.get("content-encoding") !== "identity")) return response(415, "content_type");
    if (Number(request.headers.get("content-length")) > MAX_BYTES) return response(413, "too_large");
    let raw: unknown;
    try { raw = await readJson(request); }
    catch (error) { return response(error instanceof Error && error.message === "too_large" ? 413 : 400, "invalid"); }
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return response(400, "invalid");
    const data = raw as Record<string, unknown>;
    const allowed = ["name", "email", "business", "message", "locale", "requestId", "token", "website"];
    if (Object.keys(data).some(key => !allowed.includes(key)) || Object.values(data).some(value => typeof value !== "string")) return response(400, "invalid");
    const value = (key: string) => (data[key] as string | undefined)?.trim() ?? "";
    const name = value("name"), email = value("email"), business = value("business"), message = value("message");
    const locale = value("locale"), requestId = value("requestId"), token = value("token");
    if (!name || name.length > 120 || !singleLine(name) || !validEmail(email) || !singleLine(email)
      || business.length > 160 || !singleLine(business) || message.length < 10 || message.length > 5000
      || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(message)
      || !brand.locales.includes(locale) || !uuidPattern.test(requestId)) return response(400, "invalid");
    if (value("website") || !token || token.length > 2048) return response(400, "verification");
    try {
      const verification = await send("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store",
        body: JSON.stringify({ secret, response: token }), signal: AbortSignal.timeout(6000),
      });
      if (!verification.ok) return response(503, "verification_unavailable");
      const checked = await verification.json() as { success?: boolean; hostname?: string; action?: string };
      if (checked.success !== true || checked.hostname?.toLowerCase() !== source.hostname.toLowerCase()
        || checked.action !== `contact_${brand.id}`) return response(400, "verification");
    } catch { return response(503, "verification_unavailable"); }
    const text = `Reference: ${requestId}\nBrand: ${brand.name}\nSource: ${source.origin}/${locale}#contact\nLanguage: ${locale}\nName: ${name}\nEmail: ${email}\nBusiness: ${business || "—"}\n\n${message}`;
    try {
      // Retry keys depend only on the enquiry, not the fresh anti-bot token.
      const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
      const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
      const result = await send("https://api.resend.com/emails", {
        method: "POST", cache: "no-store", signal: AbortSignal.timeout(10_000),
        headers: { "Authorization": `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `contact-${brand.id}-${requestId}-${hash}` },
        body: JSON.stringify({ from: `${brand.name} via Core Initiative <${from}>`, to: [to], reply_to: email,
          subject: `${brand.name} — New enquiry (${locale.toUpperCase()}) — ${requestId.slice(0, 8)}`, text, tags: [{ name: "brand", value: brand.id }, { name: "locale", value: locale }] }),
      });
      if (!result.ok) return response(result.status === 429 ? 429 : 502, result.status === 429 ? "busy" : "failed");
      const accepted = await result.json() as { id?: unknown };
      if (typeof accepted.id !== "string" || !accepted.id) return response(502, "failed");
      // Provider acceptance is not a guarantee of inbox delivery.
      return response(202, "accepted", requestId);
    } catch { return response(502, "failed"); }
  };
}
