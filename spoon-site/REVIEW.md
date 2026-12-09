# Spoon engineering review

Reviewed on 9 December 2026 against the local production build. This records the frontend checks performed; it is not a WCAG certification or a claim that the public domain is deployed.

## Accessibility and responsive behavior

- axe-core 4.14.1 ran in 20 scenarios with WCAG 2 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA and best-practice tags. Each scenario reported no automated violations, no horizontal overflow and no clipped semantic text after the fixes below.
- Coverage included Dutch, English and Turkish; 1280 px desktop, 768 px tablet, 390 px and 320 px layouts; short viewports; 200% root text; expanded line, letter, word and paragraph spacing; a simulated reduced-motion preference; alternate playground shapes/palettes; and progressed hero/bend scenes.
- The reduced-motion fixture exercises the JavaScript preference branch. The matching CSS media query was inspected separately; it disables smooth scrolling and CSS transitions/animations. This does not replace testing an actual OS preference on physical devices.
- Keyboard checks covered the visible skip link and main-content focus, language disclosure open/Escape/focus return, pressed shape controls, native range arrow keys and reset. Form preview moves focus to the explicitly unsent result.
- SVG download was exercised through the UI and parsed as valid, self-contained SVG without scripts, embedded external images or external references. Shapes, palettes and light changes remain local.
- The native-bottom sunset reaches its closed state. Decorative content collapses separately from meaningful footer links; no focus relocation or wheel/touch interception is used.
- Contrast over gradients, images and overlapping layers cannot be fully resolved by axe. Those incomplete results were inspected visually alongside the solid foreground/background tokens. Representative solid pairs measured 6.23:1 for muted body text, 5.69:1 for contact details, 6.15:1 for footer text and 3.38:1 for input underlines. Large coloured heading pairs remained above 3:1. Automated results alone do not establish full contrast compliance.

### Fixes made during review

1. Keep the hero caption outside the glass image's transform. Previously the rotating figure could clip its caption at 320 px; the image retains its motion while the caption stays readable.
2. Remove unsupported `zIndex` properties from sharing-card rendering and use supported SVG/text paint order instead.

## SEO and metadata

HTTP output was checked for all three locales in production and development:

- Correct document language, one H1, unique element IDs, valid internal fragments and alt attributes on every image.
- Localized title/description, canonical URL, reciprocal NL/EN/TR language alternates and Dutch `x-default`.
- Localized Open Graph/Twitter metadata, descriptive sharing-image alternatives and 1200 × 630 PNG image responses.
- Parseable WebSite/WebPage JSON-LD matching the locale and Core family relationship; no invented reviews, customers or performance results.
- Three-entry sitemap with language alternates, robots sitemap reference, permanent Dutch root redirect and an unsupported-locale 404.
- Production/development/preview indexing policy: nine valid configuration cases and five rejected malformed origins. Development, preview and local origins use `noindex`; the configured public production origin is indexable.
- Viewport metadata permits zoom. Website content is server-rendered, and decorative layers have empty alt text or are hidden from assistive technology.

## Build and repository checks

- Root `pnpm check`: shared configuration and all seven applications type-check and build successfully.
- `pnpm audit --prod`: no known dependency vulnerabilities reported at review time.
- Documentation relative links and `git diff --check`: passed.
- No application dependency was added for image generation, SVG export or the temporary audit fixture. Audit tools/pages remain outside the repository.

## Integration boundaries and remaining validation

Contact still previews/copies locally or opens an email-app draft when a public recipient is configured. No submission is delivered or stored by the website. Backend delivery, hosting and DNS are separate work.

Native screen-reader testing, physical touch devices, wider browser coverage and real-user Core Web Vitals remain unverified. Local checks do not guarantee search rankings, indexing or AI-answer inclusion. Repeat production metadata and accessibility checks against the actual deployment.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Google localized pages guidance](https://developers.google.com/search/docs/specialty/international/localized-versions).
