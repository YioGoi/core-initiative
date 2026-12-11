# Reflection

A local, multilingual visibility studio prototype within Core Initiative. Reflection owns its editorial Bodoni/Public Sans typography, sunlight yellow and ink palette, broad photographic fields and reflected-light motion.

## Run

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev:reflection
```

Open http://localhost:3005/nl. English and Turkish are available at `/en` and `/tr`; the root redirects to Dutch. No service credentials are required.

## The first prototype

- An editorial introduction leads into an expansive reflective landscape.
- The far landscape, light sweep, mist, near shore, product, shadow and reflected product use different scroll transforms. A small fictional lighting atelier, Luma, emerges within the space.
- A second scene brings one illustrative search result forward while surrounding rows recede. It does not show real rankings or promise a position.
- Website, search-result and AI-answer views present the same fictional atelier. The source button returns to the example website view and restores control focus. The example website links back to the full light study.
- Service explanations, measurement principles, Core family links and a local contact preview complete the journey.
- A reflected footer wordmark ripples over a shallow water surface. Reaching the native page bottom once settles the water and closes the decorative surface; scrolling away from the footer rearms it. Footer links remain accessible.

All Luma imagery and outcomes are labelled concept material. There is no live AI execution, ranking measurement, fabricated customer result or performance statistic. The services cover technical SEO, useful content, AI visibility and measurement; ranking, traffic and citations are not guaranteed.

## Motion and accessibility

Semantic content is server-rendered. Native scrolling is enhanced with a settling requestAnimationFrame loop, which has event/observer cleanup. Reduced-motion preferences, short screens, enlarged root text and expanded text spacing keep static/readable alternatives. Decorative layers have empty alt text or are hidden from assistive technology; the primary fictional product has a localized description. Workflow choices use pressed buttons and the source action restores focus. Footer water motion stops offscreen or in hidden tabs, settles after a short introduction, and respects reduced-motion and readable-layout preferences. Its closure does not intercept wheel/touch input or programmatically scroll the page; an upward scroll cancels a closure in progress.

See [the engineering review](REVIEW.md) for the automated, keyboard, reflow, motion and metadata checks. This remains a prototype rather than a completed accessibility certification; physical-device, native screen-reader and field-performance validation remain future work.

## Contact and metadata

Delivery is disabled by default, preserving the local preview/copy and optional `NEXT_PUBLIC_CONTACT_EMAIL` email draft. Set up the shared same-origin Next.js sender using [the contact-delivery guide](../docs/contact-delivery.md) before enabling real submissions. The integration uses Resend and server-validated Turnstile; deployment-specific credentials, DNS, recipient routing and inbox receipt must be verified before enabling public forms. No separate .NET API or enquiry database is required for this first path.

Localized title/description, canonical and language alternates, sharing cards, WebSite/WebPage structured data, robots and sitemap are included. Development, preview environments and loopback origins are noindex. The canonical production domain is target configuration, not evidence that the site is deployed.

## Files and assets

- `src/lib/content.ts`: typed Dutch, English and Turkish copy.
- `src/app/[locale]/page.tsx`: page, scene composition and metadata.
- `src/app/globals.css`: independent brand tokens and responsive scene layouts.
- `src/components/scroll-experience.tsx`: native scroll enhancement and cleanup.
- `src/components/visibility-study.tsx`: local three-perspective example.
- `src/components/water-footer.tsx`: bounded SVG water motion and native-bottom closure.
- [Asset provenance and generation prompts](ASSETS.md).

Run `pnpm check` from the repository root after application changes. No image-generation or compression dependency has been added to the workspace.
