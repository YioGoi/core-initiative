"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { useContactDelivery, ContactVerification, ContactDeliveryFeedback } from "@core-initiative/common/contact/client";
import type { Copy } from "@/lib/content";

export function ContactForm({ copy, email, locale }: { copy: Copy["contact"]; email?: string; locale: string }) {
  const delivery = useContactDelivery({ brand: "construct", locale, enabled: process.env.NEXT_PUBLIC_CONTACT_DELIVERY === "enabled", siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY });
  const id = useId();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [preview, setPreview] = useState("");
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  async function prepare(event: FormEvent<HTMLFormElement>) {
    if (delivery.enabled) { await delivery.submit(event); return; }
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = `${copy.name}: ${data.get("name")}\n${copy.email}: ${data.get("email")}\n${copy.business}: ${data.get("business") || "—"}\n\n${data.get("message")}`;
    setPreview(body);
    setCopied(false);
    if (email) {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(copy.subject)}&body=${encodeURIComponent(body)}`;
      setOpened(true);
    }
  }

  async function copyMessage() {
    try { await navigator.clipboard.writeText(preview); setCopied(true); }
    catch { document.querySelector<HTMLTextAreaElement>(`#${CSS.escape(id)}-preview`)?.select(); }
  }

  return <form method="post" className="contact-form" aria-describedby={`${id}-note`} onSubmit={prepare} onInput={delivery.clearFeedback} aria-busy={delivery.pending} onChange={() => { setPreview(""); setCopied(false); setOpened(false); }}>
    <div className="field-pair">
      <label htmlFor={`${id}-name`}>{copy.name}<input id={`${id}-name`} name="name" onInput={event => event.currentTarget.setCustomValidity("")} disabled={delivery.pending} autoComplete="name" required maxLength={120} /></label>
      <label htmlFor={`${id}-email`}>{copy.email}<input id={`${id}-email`} name="email" type="email" disabled={delivery.pending} autoComplete="email" required maxLength={254} /></label>
    </div>
    <label htmlFor={`${id}-business`}>{copy.business} <span>({copy.optional})</span><input id={`${id}-business`} name="business" disabled={delivery.pending} autoComplete="organization" maxLength={160} /></label>
    <label htmlFor={`${id}-message`}>{copy.message}<textarea id={`${id}-message`} name="message" onInput={event => event.currentTarget.setCustomValidity("")} disabled={delivery.pending} rows={4} required maxLength={1800} placeholder={copy.placeholder} /></label>
    <ContactVerification delivery={delivery} />
    <div className="form-action"><button className="button button-dark" type="submit" disabled={!ready || delivery.pending || !delivery.canSubmit}>{delivery.enabled ? delivery.button : email ? copy.submit : copy.previewSubmit}</button><p id={`${id}-note`}>{delivery.enabled ? delivery.copy.note : email ? copy.note : copy.previewNote}</p></div>
    {delivery.enabled && <p className="form-note">{delivery.copy.privacy}</p>}
    <ContactDeliveryFeedback delivery={delivery} />
    <noscript><p>{delivery.enabled ? delivery.copy.noScript : copy.enable}</p></noscript>
    <div aria-live="polite" className="form-feedback">
      {preview && <div className="message-preview"><p>{opened ? copy.draftReady : copy.ready}</p><label className="sr-only" htmlFor={`${id}-preview`}>{copy.message}</label><textarea id={`${id}-preview`} readOnly value={preview} rows={7} /><button type="button" className="text-button" onClick={copyMessage}>{copied ? copy.copied : copy.copy}</button></div>}
    </div>
  </form>;
}
