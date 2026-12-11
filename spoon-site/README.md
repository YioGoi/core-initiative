# Spoon

A local, multilingual creative-workshop prototype in the Core Initiative family. Spoon owns its rounded Bricolage Grotesque / Manrope typography, sunrise palette, natural backdrop, prismatic glass and playful material studies.

## Run

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev:spoon
```

Open http://localhost:3006/nl. English and Turkish are available at `/en` and `/tr`; `/` redirects to Dutch. No service credentials are required.

## First prototype

- A broad sunrise meadow and an independently moving glass ribbon introduce the workshop. The Spoon mark has a clear bowl and straight handle at rest; scrolling briefly bends it and returns it to its original shape.
- Four original CSS studies explore images, motion, sound and playful software. They are concepts rather than client cases; no sound autoplays.
- A second scroll scene bends the glass form through layered colour fields.
- The working light playground changes shape, palette and light angle locally. Visitors can download their drawing as a self-contained SVG or reset it. No model request, upload or account is involved.
- A Core family directory, local message preview and bounded sunset-footer closure complete the journey.

This is a reviewed visual prototype, not a finished production release or an accessibility certification. See the [engineering review](REVIEW.md) for completed checks, fixes and remaining validation. Native screen-reader, physical-device, broader browser and field-performance validation remain future work.

## Motion and accessibility

Semantic content is server-rendered. Native scrolling drives two settling animation scenes; no wheel/touch interception is used. Reduced motion, short viewports, enlarged root text and expanded text spacing keep static/readable alternatives. Decorative layers have empty alt text or are hidden from assistive technology. The principal glass artwork has localized alternative text.

The playground uses ordinary pressed buttons, named fieldsets and a native keyboard-operable range input. The SVG has an accessible description; download status is polite. Object URLs, observers, listeners and scheduled frames are cleaned up. The footer sunset runs once at the native bottom and rearms after leaving the footer; it does not programmatically scroll the visitor.

## Contact and metadata

Delivery is disabled by default, preserving the local preview/copy and optional `NEXT_PUBLIC_CONTACT_EMAIL` email draft. Set up the shared same-origin Next.js sender using [the contact-delivery guide](../docs/contact-delivery.md) before enabling real submissions. The integration uses Resend and server-validated Turnstile; deployment-specific credentials, DNS, recipient routing and inbox receipt must be verified before enabling public forms. No separate .NET API or enquiry database is required for this first path.

Localized title/description, canonical and language alternates, sharing cards, WebSite/WebPage structured data, robots and sitemap are included. Development, preview environments and loopback origins are noindex. The public domain is target configuration, not a deployment claim.

## Files and assets

- `src/lib/content.ts`: typed Dutch, English and Turkish copy.
- `src/app/[locale]/page.tsx`: page, compositions and metadata.
- `src/app/globals.css`: independent brand tokens and responsive scene layouts.
- `src/components/light-playground.tsx`: local drawing controls and SVG export.
- `src/components/motion-experience.tsx`: scroll enhancement and cleanup.
- `src/components/sunset-footer.tsx`: bounded sunset and closure.
- [Asset provenance and generation prompts](ASSETS.md).

Run `pnpm check` from the repository root after application changes. No image-generation, font-compression or drawing dependency was added to the workspace.
