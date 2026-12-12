# Core Initiative

The multilingual umbrella-site prototype connecting Construct, Cookie, Tool, Agent, Reflection and Spoon. Core owns its obsidian/platinum palette, Syne/Public Sans typography and a new six-surface kernel growing out of Seed of Life geometry.

## Run locally

From the repository root:

```sh
pnpm install --frozen-lockfile
pnpm dev:core
```

Open http://localhost:3000/nl. English and Turkish are available at `/en` and `/tr`; `/` redirects to Dutch. No credentials or external services are required.

## First prototype

- A native WebGL sculpture opens six pearlescent shells and gathers them around a faceted kernel. Scroll also changes its orientation and camera scale; fine-pointer input adds a small perspective response.
- The Seed of Life scaffold remains visible behind the object. A native SVG version is the fallback when WebGL is unavailable or its context is lost.
- A six-direction explorer changes the studio description, accent and destination with ordinary pressed buttons. All six studio links also appear in the footer. The publication note makes clear that linked sites may not be live yet.
- A separate depth scene folds six material planes into a shared centre. Static/readable alternatives retain the content.
- AI Team and Mind Palace link to their actual portfolio entries with creator attribution. Decorative project studies are original CSS/SVG illustrations, explicitly distinguished from product screenshots. Their descriptions reflect the portfolio's published scope: AI Team is a controlled CLI workflow with human review; Mind Palace is in development.
- The footer iris closes once at the native bottom and rearms after leaving the footer. Meaningful navigation stays outside the collapsing decoration.

This is a local visual prototype for discussion. The unstyled Core signature is shared with the six specialist sites through `@core-initiative/common/component/core-mark`; each studio retains its own brand mark, colours and layout. Publication is handled separately through the repository contribution workflow.

## Motion and accessibility

Content, headings and navigation are server-rendered. Native scrolling drives settling animation frames; there is no wheel/touch interception or idle rendering loop. Hidden/offscreen artwork stops drawing. WebGL resolution is capped, and buffers, programs, shaders, observers and event listeners are disposed on cleanup. Context restoration rebuilds the scene.

The header includes a motion control. Reduced motion, short viewports, enlarged root text and expanded text spacing keep static/readable layouts. The decorative sculpture and project studies are hidden from assistive technology; the page text explains the collective independently of the artwork. Language navigation, form controls and studio selection remain native keyboard-operable elements.

See the [engineering review](REVIEW.md) for completed checks, fixes and limits. This is not an accessibility certification. Native screen-reader, physical-device, broader-browser and field-performance validation remain future work.

## Contact and metadata

Delivery is disabled by default, preserving the local preview/copy and optional `NEXT_PUBLIC_CONTACT_EMAIL` email draft. Set up the shared same-origin Next.js sender using [the contact-delivery guide](../docs/contact-delivery.md) before enabling real submissions. The integration uses Resend and server-validated Turnstile; deployment-specific credentials, DNS, recipient routing and inbox receipt must be verified before enabling public forms. No separate .NET API or enquiry database is required for this first path.

Localized metadata, canonical/hreflang, WebSite/WebPage structured data, sharing cards, robots and sitemap are included. Development, preview environments and loopback origins are noindex. The configured public origin is not a deployment claim.

## Files

- `src/lib/content.ts`: typed NL/EN/TR copy.
- `src/app/[locale]/page.tsx`: narrative, project references and metadata.
- `src/app/globals.css`: independent brand tokens and responsive scene layouts.
- `src/graphics/sculpture-renderer.ts`: native mesh generation, material shaders and GPU cleanup.
- `src/components/experience.tsx`: settling scroll/pointer enhancement and motion control.
- `src/components/core-sculpture.tsx`: WebGL lifecycle and SVG fallback.
- `src/components/collective.tsx`: six-studio explorer.
- `src/components/core-closure.tsx`: bounded footer iris.
- [Asset and font provenance](ASSETS.md).

Run `pnpm check` from the repository root after application changes.

## Family story

The first editorial chapter explains the origin of the six specialist brands, their independent visual languages and shared engineering foundation. It describes our own initiative, not a client commission or measured commercial results.

- Dutch: `/nl/stories/een-kern-zes-werelden`
- English: `/en/stories/one-core-six-worlds`
- Turkish: `/tr/stories/bir-cekirdek-alti-dunya`

The homepage links to the chapter. Each locale preserves the article when switching languages, with self-canonical metadata, reciprocal hreflang, Article/BreadcrumbList structured data and sitemap entries. The six identity cards are illustrations using existing marks and colours, not screenshots. Links open the actual studio sites.

Construct’s service pages link to this chapter, which links back to both services and the preparation guide. Shared story routes live in `common/config/index.ts`. For a connected local preview, set `NEXT_PUBLIC_SITE_ORIGIN=http://localhost:3000` and `NEXT_PUBLIC_CONSTRUCT_ORIGIN=http://localhost:3001` in the ignored Core `.env.local`; set `NEXT_PUBLIC_CORE_ORIGIN=http://localhost:3000` in Construct’s ignored `.env.local`. Omit sibling-origin overrides in production. No credentials are needed; preview form delivery remains disabled.
