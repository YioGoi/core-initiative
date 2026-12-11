# Core engineering review

Reviewed on 10 December 2026 against the local production build. This records the frontend checks performed; it is not a WCAG certification or a claim that the public domain is deployed.

## Accessibility and responsive behavior

- axe-core 4.14.1 ran in 30 scenarios with WCAG 2 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA and best-practice tags. Each passed 47 rules with no automated violations, horizontal overflow or clipped visible semantic text after fixes.
- Coverage included NL/EN/TR; desktop, 768 px tablet, 390 px and 320 px layouts; short viewports; 200% root text; expanded line/letter/word/paragraph spacing; a simulated reduced-motion preference; the motion control; all six studio states; progressed formation/convergence scenes; and focus within a progressed hero.
- The reduced-motion fixture exercises the JavaScript preference branch with matching static CSS. The actual media-query rules were inspected separately. This does not replace testing an OS preference on physical devices.
- Keyboard checks covered the visible skip link/main-content focus, language disclosure open/Escape/focus return and backward navigation from the collective to the hero action. The hero action remains fully visible with opacity 1 when focused, including after its normal scroll fade.
- Native pressed buttons expose studio selection; the selected description and destination update in a polite live region. Forms retain labels, autocomplete, required constraints, local validation and explicit unsent-preview semantics.
- Browser-local WebGL failure fixtures verified both a null context and thrown context-creation error. The page remains usable with its SVG fallback. A real `WEBGL_lose_context` loss and restoration were also exercised: the fallback appears, then the native renderer is rebuilt.
- The footer iris closes at the native bottom; meaningful links are outside the collapsing decoration. Reduced motion/readability preferences suppress its enhancement.

### Contrast and automated limits

Canvas highlights, gradients and overlapping decorative layers produce axe contrast results requiring manual review. Small header/aside text has a dark protective surface; light-section keyboard outlines use dark ink. Representative solid pairs measured 6.92:1 for studio metadata, 5.46:1 for project text, 8.31:1 for the light-section focus outline, 6.79:1 for contact notes and 7.71:1 for footer metadata.

Decorative oversized words and artwork do not convey unique information. Intentionally faded scene text is excluded from the visible-clipping probe; focused controls are checked separately. Automated results and representative contrast measurements do not establish full conformance across every GPU-rendered frame.

## Fixes made during review

1. Restore the hero heading, description and action when that action has keyboard-visible focus. Previously a progressed scroll scene could leave the focused link invisible.
2. Catch browser/device-policy exceptions during WebGL context acquisition. Previously a thrown error could unmount the page instead of showing the SVG fallback.
3. Protect small text over bright 3D surfaces and use a contrasting focus indicator on the light project surface.
4. Align the footer's expanded-word-spacing check with the main experience's readability handling.

## SEO and metadata

HTTP output was checked for all three locales in production and development:

- Correct document language, one H1, unique IDs and valid local fragments.
- Localized titles/descriptions, canonical URLs, reciprocal NL/EN/TR alternates and Dutch `x-default`.
- Open Graph/Twitter metadata, descriptive localized sharing-image alternatives and 1200 × 630 PNG responses.
- Parseable WebSite/WebPage JSON-LD matching the locale. Real portfolio links retain project fragments and creator attribution; no client, adoption or team-size claims were invented.
- Three-entry sitemap with language alternates, robots sitemap reference, permanent Dutch root redirect and unsupported-locale 404.
- Indexing guard checks: nine valid configuration cases and five rejected malformed origins. Development, preview and local origins use `noindex`; the configured public production origin is indexable.
- Viewport metadata permits zoom. Semantic content is server-rendered, and decorative SVG/canvas compositions are hidden from assistive technology.

## Repository and integration boundaries

Root `pnpm check` type-checks shared configuration and builds all seven applications. `pnpm audit --prod` reported no known advisories at review time. Documentation links and staged whitespace are checked before publication. Temporary audit fixtures and tools remain outside the repository; no rendering or audit dependency was added.

Contact still previews/copies locally or opens an email-app draft when configured. The site does not deliver or store submissions. Hosting, DNS and server-side contact delivery remain separate work. The new Core mark is limited to this application until its rollout is requested.

Native screen-reader testing, physical touch devices, wider browser/GPU coverage and real-user Core Web Vitals remain unverified. Local results do not guarantee indexing or rankings. Repeat production metadata/accessibility checks against the actual deployment.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Focus not obscured](https://www.w3.org/WAI/WCAG22/Understanding/focus-not-obscured-minimum), [Google localized pages guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).

## Family identity follow-up

The shared Core signature has since been rolled out to all seven applications. See the [family review](../docs/family-review.md) for cross-site checks and the remaining physical-device/native-reader validation. The specialist marks and visual directions remain independent.
