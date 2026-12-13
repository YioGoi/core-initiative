# Agent

A local, multilingual AI studio prototype in the Core Initiative family. Agent owns its mineral palette, typography, aperture geometry and motion; it does not reuse the visual styling of Construct, Cookie or Tool.

## Run

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev:agent
```

Open http://localhost:3004/nl. English and Turkish are available at `/en` and `/tr`. The root route redirects to Dutch. No service account or configuration is required.

## Business service page

The business service has localized routes:

- Dutch: `/nl/ai-agents-voor-bedrijven`
- English: `/en/ai-agents-for-business`
- Turkish: `/tr/isletmeler-icin-ai-agentlari`

The home page links to this service from its expertise section. Language switching preserves the service destination. Copy lives in `src/lib/business-service-content.ts`; localized paths live in `src/lib/business-service-paths.ts`. The page explains three illustrative applications, human review, implementation steps and frequently asked questions. AI Team is identified as our own engineering project, rather than a customer case study.

The service uses document-flow layouts and a bounded CSS entry animation, with a static reduced-motion alternative. It reuses the existing contact form and circuit footer without adding a backend or invoking an AI model. Each translation has its own canonical URL, reciprocal language alternates, Service and BreadcrumbList structured data, a sharing image and a sitemap entry. Local preview remains noindex; deployment is a separate step.

## Prototype scope

- A dimensional aperture opens with native scrolling.
- An illustrative workflow switches between research, operations and engineering. These examples run entirely in the browser; no model, tool or external API is invoked.
- The AI Team section links to Yiğit Doğan’s portfolio and states the product’s current verification scope. Its process illustration is not a screenshot or live monitor.
- A handoff study collects several surfaces behind a review document.
- A Core family directory, language disclosure and local contact preview complete the first visitor journey.
- At the native page bottom, a decorative circuit chamber opens beneath the Agent wordmark. Small peer circuits fill the entire width across three perspective planes. Signals travel between neighbouring circuits and depth layers before the chamber closes. The field is illustrative; it does not display live agent activity.

Delivery is disabled by default, preserving the local preview/copy and optional `NEXT_PUBLIC_CONTACT_EMAIL` email draft. Set up the shared same-origin Next.js sender using [the contact-delivery guide](../docs/contact-delivery.md) before enabling real submissions. The integration uses Resend and server-validated Turnstile; deployment-specific credentials, DNS, recipient routing and inbox receipt must be verified before enabling public forms. No separate .NET API or enquiry database is required for this first path.

## Motion and accessibility

Semantic content is server-rendered. A small client wrapper enhances the three scenes on viewports at least 600px high with normal text sizing and no reduced-motion preference. Narrow viewports retain dedicated depth compositions. Enlarged text, expanded text spacing and short viewports use document-flow layouts. Native scrolling and keyboard navigation are not intercepted. The animation frame loop runs while scroll interpolation is settling; listeners, observers and frames are cleaned up on unmount.

The footer chamber uses a bounded canvas sequence with a capped pixel ratio. Its reveal follows the bottom edge only while active; upward wheel, touch or keyboard input and native upward scrolling release bottom-following and pauses the chamber without shrinking the document underneath the visitor. Returning to the bottom finishes the closure; leaving the footer rearms the reveal. Reduced motion, enlarged text, expanded spacing and short viewports skip this decorative sequence. The loop pauses offscreen and in hidden tabs; all listeners and observers are cleaned up.

The scene illustrations use native CSS and SVG. Decorative layers are hidden from assistive technology; the meaningful workflow labels remain text. Workflow choices are ordinary buttons with pressed states. They do not execute tasks.

## Files

- `src/lib/content.ts`: typed Dutch, English and Turkish copy.
- `src/app/[locale]/page.tsx`: page content, metadata and structured data.
- `src/app/globals.css`: independent brand tokens and responsive scene layouts.
- `src/components/motion-experience.tsx`: scroll enhancement and lifecycle.
- `src/components/workflow-study.tsx`: illustrative workflow selection.
- `src/components/contact-form.tsx`: local message preview / email draft.
- `src/components/circuit-footer.tsx`: independent, full-width collective circuit artwork.
- `../common/component/footer-reveal.tsx`: unstyled native-bottom lifecycle shared with Tool.

## Fonts and assets

Archivo and Source Sans 3 are self-hosted as compressed WOFF2 variable fonts from the official [Google Fonts repository](https://github.com/google/fonts), with their SIL Open Font Licenses included alongside the files. A licensed IBM Plex Mono file is used only for the generated sharing image. All aperture, workflow and document artwork is made in CSS/SVG; no stock images, client logos, performance claims or fictional customer testimonials are used.

## Validation and publication

Run `pnpm check` from the root. Canonical and language alternates, localized sharing images, WebSite/WebPage structured data, robots and sitemap are configured. Development, preview environments and loopback origins are marked noindex. The public origin defaults to `https://agent.coreinitiative.nl`; it is a target configuration, not evidence that the site has been published.

See [the engineering review](REVIEW.md) for the tested accessibility, reflow, motion, metadata and dependency scope. Production deployment, a native screen-reader/device matrix and real contact delivery remain separate work.
