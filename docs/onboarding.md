# Quick onboarding

Read the root [README](../README.md), then run:

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev:construct
```

Open http://localhost:3001/nl. English and Turkish are available at `/en` and `/tr`. The frontend runs without .NET, a database or external service accounts.

For Cookie's independent design studio concept, run `pnpm dev:cookie` and open http://localhost:3002/nl. See the [Cookie guide](../cookie-site/README.md) for its two motion scenes, locale copy, assets and local contact preview.

For Tool’s software and systems studio, run `pnpm dev:tool` and open http://localhost:3003/nl. Its [guide](../tool-site/README.md) covers the phase instrument, mobile workflow, depth study and local contact preview.

For Agent’s AI studio prototype, run `pnpm dev:agent` and open http://localhost:3004/nl. Its [guide](../agent-site/README.md) covers the aperture, selectable workflow illustration, AI Team reference and human-handoff motion.

For Reflection’s visibility studio prototype, run `pnpm dev:reflection` and open http://localhost:3005/nl. Its [guide](../reflection-site/README.md) explains the panoramic product scene, three-perspective example and independent visual direction.

Before starting a task, read the [contribution workflow](../CONTRIBUTING.md). Work on a task branch and open a PR to `main`. PRs authored by `vtozkan` require `YioGoi`'s approving human review; PRs authored by `YioGoi` do not require collaborator approval. CI, an up-to-date branch and resolved review conversations remain mandatory for everyone. New reviewable commits dismiss earlier approvals. The PR-only owner review exception must not be used to skip review of a collaborator's changes. Merging does not deploy: the owner or authorized operator performs a separate release check and obtains explicit owner go-ahead before production.

## First tour

1. Read the first screen and service sections to see Construct's offering.
2. Scroll through the layered atelier and the instrument commerce scene, where a listening chamber expands and collapses before the square joins the seven-circle Core family.
3. Open the family descriptions and portfolio links. The ceramics and instrument examples are labelled fictional concepts, not customer case studies.
4. At the bottom, keep scrolling down to reveal the moving particle field. Release to let the footer spring back. Upward scrolling stays native. Touch and keyboard gestures are supported; reduced-motion preferences disable the effect.
5. Try the contact form. Without configuration it previews and copies a message. With an address configured it opens an email draft. Neither mode submits to a server.

## Files to explore

| File | Purpose |
| --- | --- |
| `common/config/index.ts` | Brand names, target origins and supported locales |
| `construct-site/src/app/[locale]/page.tsx` | Server-rendered page, metadata, links and form integration |
| `construct-site/src/lib/content.ts` | Typed Dutch, English and Turkish website copy |
| `construct-site/src/app/globals.css` | Construct's local visual tokens and responsive styling |
| `construct-site/src/components/scroll-experience.tsx` | Scroll scene enhancement and lifecycle cleanup |
| `construct-site/src/components/motion-scenes.tsx` | Server-rendered scene markup |
| `construct-site/src/components/elastic-footer.tsx` | Footer spring, input handling and particle canvas |
| `construct-site/src/components/contact-form.tsx` | Contact fields and current email-draft/preview behavior |
| `construct-site/src/app/sitemap.ts` | Localized discovery URLs |
| `construct-site/src/app/robots.ts` | Crawler rules and sitemap location |
| `construct-site/.env.example` | Optional public origin and recipient configuration |
| `core-initiative-site/src/app/[locale]/page.tsx` | Umbrella narrative, six-studio explorer and project references |

## Local contact configuration

Copy `construct-site/.env.example` to `construct-site/.env.local` if needed. `NEXT_PUBLIC_CONTACT_EMAIL` is a public recipient address, not a credential. Leave it blank to use preview/copy mode. Restart the dev server after changing environment variables; production builds embed public values at build time.

Never put email provider credentials into a `NEXT_PUBLIC_` variable. Keep `.env.local` out of commits.

## Contact delivery

All seven applications expose a same-origin `POST /api/contact` backed by `common/contact/server.ts`. `common/contact/client.tsx` provides shared pending/success/failure behavior and a lazy Turnstile widget; brand-specific markup and styling remain local.

Delivery is disabled by default. Follow [the contact setup guide](contact-delivery.md) to configure the sender, fixed destination inbox and Turnstile keys. Public mode/site-key values are embedded at build time. Provider credentials and the actual destination remain server-side. The existing email-draft/local-preview behavior remains available while delivery is disabled.

Run `pnpm test:contact` for validation, routing, verification, retry and provider-failure checks. Tests mock external services and never send email. A real destination-inbox test remains required before enabling public forms.

Persistence, a dashboard, retries and a separate .NET service can follow when the workflow needs them.

## Validation and deployment

Run `pnpm check` from the repository root after application or shared-config changes. Use each application's directory as the deployment project root while retaining the workspace lockfile and shared dependency. Source collaboration is ready; production hosting, email delivery and DNS still need configuration.

Keep repository documentation, comments and development guidance in English. Keep translated website content in its locale dictionary.

## Spoon prototype

Run `pnpm dev:spoon` and open http://localhost:3006/nl. Its creative direction, local SVG playground, motion and asset provenance are documented in [the Spoon guide](../spoon-site/README.md).

## Core umbrella prototype

Run `pnpm dev:core` and open http://localhost:3000/nl. The six-studio explorer, native sculpture, motion boundaries and new local mark are documented in [the Core guide](../core-initiative-site/README.md). All seven applications use the shared Core signature; each specialist keeps its independent brand mark and visual direction.
