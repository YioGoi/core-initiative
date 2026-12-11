"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import type { BrandId, Locale } from "../config/index";
import { deliveryCopy } from "./copy";

type Options = { brand: BrandId; locale: string; enabled: boolean; siteKey?: string };
type Status = "idle" | "pending" | "sent" | "error";
type VerificationApi = { render: (container: HTMLElement, options: Record<string, unknown>) => string; remove: (id: string) => void };
declare global { interface Window { turnstile?: VerificationApi } }
let scriptPromise: Promise<VerificationApi> | undefined;
function loadVerification() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise<VerificationApi>((resolve, reject) => {
    const script = document.createElement("script");
    const timeout = setTimeout(fail, 15_000);
    function fail() { clearTimeout(timeout); script.remove(); scriptPromise = undefined; reject(new Error("Verification unavailable")); }
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = () => { clearTimeout(timeout); if (window.turnstile) resolve(window.turnstile); else fail(); };
    script.onerror = fail;
    document.head.append(script);
  });
  return scriptPromise;
}

/** Shared delivery behavior; each brand retains its form markup and visual styling. */
export function useContactDelivery(options: Options) {
  const locale: Locale = options.locale === "en" || options.locale === "tr" ? options.locale : "nl";
  const copy = deliveryCopy[locale];
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [token, setToken] = useState("");
  const [reset, setReset] = useState(0);
  const locked = useRef(false);
  const requestId = useRef("");
  const controller = useRef<AbortController | null>(null);
  const feedbackRef = useRef<HTMLParagraphElement>(null);
  const onToken = useCallback((value: string) => setToken(value), []);
  useEffect(() => () => controller.current?.abort(), []);
  useEffect(() => {
    if (status !== "error" && status !== "sent") return;
    const frame = requestAnimationFrame(() => feedbackRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [status, error]);
  function clearFeedback() {
    if (locked.current) return;
    requestId.current = "";
    setStatus("idle"); setError("");
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (locked.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const name = String(values.get("name") || "").trim();
    const message = String(values.get("idea") || values.get("message") || "").trim();
    const nameField = form.elements.namedItem("name") as HTMLInputElement;
    const messageField = (form.elements.namedItem("idea") || form.elements.namedItem("message")) as HTMLTextAreaElement;
    nameField.setCustomValidity(name ? "" : copy.invalidName);
    messageField.setCustomValidity(message.length >= 10 ? "" : copy.invalidMessage);
    if (!form.reportValidity()) return;
    if (!token) { setError(copy.verification); setStatus("error"); return; }
    locked.current = true; setStatus("pending"); setError("");
    requestId.current ||= crypto.randomUUID();
    const active = new AbortController(); controller.current = active;
    const timeout = setTimeout(() => active.abort(), 22_000);
    try {
      const result = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: active.signal,
        body: JSON.stringify({ name, email: String(values.get("email") || "").trim(), message,
          business: String(values.get("business") || "").trim(), website: String(values.get("website") || ""),
          locale, requestId: requestId.current, token }),
      });
      const body = await result.json() as { ok?: boolean; code?: string };
      if (result.status === 202 && body.ok === true && body.code === "accepted") {
        form.reset(); requestId.current = ""; setStatus("sent");
      } else {
        const reason = body.code;
        setError(reason === "invalid" ? copy.invalid : reason === "unavailable" ? copy.unavailable
          : reason === "verification" ? copy.verification : reason === "busy" ? copy.busy : copy.failed);
        setStatus("error");
      }
    } catch { if (!active.signal.aborted || controller.current === active) { setError(copy.failed); setStatus("error"); } }
    finally {
      clearTimeout(timeout); controller.current = null; locked.current = false; setToken(""); setReset(value => value + 1);
    }
  }
  return { ...options, locale, copy, status, error, token, reset, onToken, submit, clearFeedback, feedbackRef,
    pending: status === "pending", canSubmit: !options.enabled || Boolean(token), button: status === "pending" ? copy.sending : copy.send };
}

type Delivery = ReturnType<typeof useContactDelivery>;

export function ContactVerification({ delivery }: { delivery: Delivery }) {
  const { enabled, siteKey, locale, brand, onToken, reset, copy } = delivery;
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const container = containerRef.current;
    if (!enabled || !container) return;
    let disposed = false, started = false, widget: string | undefined, api: VerificationApi | undefined;
    onToken(""); setState("loading");
    async function start() {
      if (started) return; started = true;
      if (!siteKey) { setState("failed"); return; }
      try {
        api = await loadVerification();
        if (disposed) return;
        widget = api.render(container!, {
          sitekey: siteKey, action: `contact_${brand}`, language: locale, theme: "auto",
          size: container!.clientWidth < 300 ? "compact" : "flexible",
          "response-field": false,
          callback: (value: string) => { if (!disposed) { onToken(value); setState("ready"); } },
          "expired-callback": () => { if (!disposed) { onToken(""); setState("failed"); } },
          "error-callback": () => { if (!disposed) { onToken(""); setState("failed"); } },
        });
      } catch { if (!disposed) setState("failed"); }
    }
    const observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); void start(); } }, { rootMargin: "200px" });
    observer.observe(container);
    return () => { disposed = true; observer.disconnect(); if (widget !== undefined) api?.remove(widget); };
  }, [enabled, siteKey, locale, brand, onToken, reset, attempt]);
  if (!enabled) return null;
  return <div className="contact-verification">
    <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden aria-hidden="true" />
    <div ref={containerRef} />
    {state === "loading" && <p className="form-note" role="status">{copy.checking}</p>}
    {state === "failed" && <div><p className="form-note" role="status">{copy.verificationFailed}</p><button className="text-link" type="button" onClick={() => setAttempt(value => value + 1)}>{copy.retry}</button></div>}
  </div>;
}

export function ContactDeliveryFeedback({ delivery }: { delivery: Delivery }) {
  if (!delivery.enabled || (delivery.status !== "sent" && delivery.status !== "error")) return null;
  return <p className="form-note" ref={delivery.feedbackRef} tabIndex={-1} role={delivery.status === "error" ? "alert" : "status"}>
    {delivery.status === "sent" ? delivery.copy.sent : delivery.error}
  </p>;
}
