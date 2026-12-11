# Architecture and integration boundaries

## Implemented

One monorepo contains independent Next.js applications and shared configuration. Construct has a multilingual web studio frontend; Cookie has a multilingual design studio concept; Core has a local umbrella-site prototype with a native WebGL kernel, six-studio explorer and convergence/iris motion. Tool has a local-only software studio prototype with its own phase and layered-system motion language. Agent has a local AI studio prototype with aperture, selectable workflow and human-handoff scenes. Reflection has a local visibility studio prototype with a broad parallax landscape and fictional product/search/AI studies. Spoon has a local creative-workshop prototype with sunrise/glass scenes, original material studies and a browser-local SVG playground.

The page and scene markup are server-rendered. Small client components enhance scrolling, the elastic footer and the contact forms. Each brand owns its design tokens and local components. Native scrolling, reduced-motion support and cleanup of animation/input handlers are part of the current implementation. Core, Cookie, Tool, Agent, Reflection and Spoon have dedicated mobile motion layouts. Reduced-motion preferences, short viewports and enlarged text retain complete static compositions.

```mermaid
flowchart TD
    Sites["Seven independent Next.js brand sites"] --> Form["Local brand form markup"]
    Form --> Client["Shared delivery state and lazy Turnstile widget"]
    Client --> Route["Same-origin POST /api/contact"]
    Route --> Validate["Shared validation and fixed server-side brand routing"]
    Validate --> Turnstile["Cloudflare token, hostname and action verification"]
    Turnstile --> Resend["Resend notification with enquiry idempotency key"]
    Resend --> Inbox["One configured inbox; customer address is Reply-To"]
```

This path is implemented but disabled by default; production credentials, canonical origins, hosting and a production inbox test remain deployment requirements. Local delivery verification is recorded in the contact guide. Disabled forms retain their original local preview/email draft. A provider accepting a request does not prove inbox delivery.

## Contact boundary

The server fixes the originating brand and recipient rather than trusting browser-supplied routing. It validates origin, JSON content type, streamed byte count, locale, field types/lengths and a submission ID before any external call. A honeypot supplements Turnstile; the server checks the token result, exact hostname and brand-specific action. Cross-site requests and unconfigured preview deployments fail closed.

The provider receives one plain-text notification for the configured inbox, with the visitor’s validated email as Reply-To. There are no customer auto-replies, arbitrary recipients or user HTML. An idempotency key derived from brand, submission ID and normalized enquiry protects retries. Secrets, recipient routing and raw provider errors are not sent to the browser. The application does not persist or log enquiries; the email provider and destination mailbox still process and retain mail according to their account settings.

The frontend preserves text on failure, prevents duplicate pending submissions and reports success only after provider acceptance. It resets the verification widget after an attempt; changing public delivery mode/site-key values requires a rebuild. No credentials means no provider call. The detailed configuration is in [contact delivery](contact-delivery.md).

## Deferred

- Enquiry persistence and an admin dashboard.
- Delivery webhooks, retry jobs and mailbox synchronization.
- Automated acknowledgement emails.
- A separate ASP.NET Core API if future orchestration requires it.
- Production hosting, request limits and production-domain inbox verification.

These can be introduced as requirements emerge. Supabase is not part of the current setup.

## Brand and product boundaries

The unstyled Core signature is implemented once in `common/component/core-mark.tsx` and consumed by all seven applications. Each brand controls its fonts, palette, spacing, composition and motion. A shared origin and specialist relationships connect the sites. The seven brand definitions are navigation/configuration data, not seven deployed applications.

Mind Palace and AI Team link to their actual portfolio entries with attribution to their maker. The fictional ceramics and instrument concepts are labelled separately from real products.

Canonical URLs, reciprocal language alternates, localized sharing cards, WebSite/WebPage structured data, robots and the sitemap are implemented in Core, Construct, Cookie, Tool, Agent, Reflection and Spoon. Visibility measurement and original service content remain ongoing work; connecting the brands is not treated as a ranking guarantee.
