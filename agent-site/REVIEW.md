# Agent engineering review

Reviewed on 3 December 2026. Scope: the multilingual Agent frontend, its scroll enhancements, illustrative workflows, local contact preview and metadata. No mail API or production hosting was introduced.

## Findings corrected

- At 320 CSS pixels and 200% root text size, the language control exceeded the header width. The readable layout now wraps the header and anchors the language menu within the viewport.
- Enlarged text could overflow the illustrated review document and long handoff labels. The readable layout now renders the review document in normal flow; long labels can wrap without shrinking their type.
- WCAG text-spacing overrides could overflow fixed-height sticky stages and push a review stamp onto a lower-contrast background. Expanded letter/word spacing now selects the complete document-flow layout, preserving the text and its surface.
- Decorative geometry and context chips were constrained separately from meaningful text. The enlarged layout has no horizontal page overflow in the tested cases.
- The full Archivo and Source Sans 3 variable fonts were compressed from TTF to WOFF2. Their combined source size decreased from 1,304,936 to 359,636 bytes (about 72%). Glyph coverage and font licenses are retained. The sharing-image font remains server-side.

## Automated accessibility

axe-core 4.14.1 ran in the browser against the hydrated application with WCAG 2 A/AA, WCAG 2.1 A/AA, WCAG 2.2 AA and best-practice tags.

| Scenario | Scope | Result |
| --- | --- | --- |
| Standard desktop | NL, EN, TR; 1280 × 900 | No reported violations; 47 rules passed per locale |
| Enlarged text | NL, EN, TR; 320 × 800; 32px root text | No reported violations, horizontal page overflow or detected clipped semantic text |
| Text spacing | NL, EN, TR; 320 × 800; 1.5 line height, .12em letter spacing, .16em word spacing, 2em paragraph spacing | No reported violations or detected text clipping/overflow |
| Short viewport | NL; 320 × 568 | Static fallback; no reported violations or detected text clipping/overflow |
| Reduced-motion JavaScript branch | NL/EN desktop and TR mobile | Simulated MediaQueryList preference after hydration disables motion; no reported violations or detected text clipping/overflow |
| Representative motion states | Desktop aperture end, workflow midpoint, handoff midpoint; mobile workflow midpoint, aperture end and handoff near completion | No reported violations or detected text clipping/overflow |

There were 19 final scenarios. Each reported 47 passed rules. Layered/pseudo-element backgrounds left 9–11 contrast nodes per scenario for manual review; these are not silently counted as passes. Conservative checks of the primary unresolved foreground/gradient combinations gave 4.72:1 or better, including all three role-card surfaces. Decorative portal labels are hidden from assistive technology.

The 320 CSS pixel checks exercise narrow reflow; the 32px root setting doubles the base text independently. These are not a claim that every browser/OS zoom combination was tested.

## Manual interaction and code review

- Tab and Enter activate the skip link and focus `main`.
- The native language disclosure opens from the keyboard. Escape closes it and restores summary focus. Locale names use their own language attributes.
- Workflow buttons expose pressed states, work with Enter and update a polite, atomic result region. The examples remain visibly identified as illustrations; no AI request is sent.
- The form rejects whitespace-only names and messages and focuses the invalid field. Valid input opens a focused, named local preview marked as not sent. Submitted details do not enter the URL. No mail is delivered or persisted.
- Form labels, autocomplete, required constraints, input types and length limits were reviewed. Decorative CSS/SVG has no missing image-alt requirement; useful illustrations have accompanying text/captions.
- Native scroll is not intercepted. No autoplay, flashing or endlessly running animation is present. Scroll interpolation settles at rest; listeners, observers and scheduled frames have cleanup.
- The clean standalone development page produced no console warnings or errors during the keyboard/form checks.
- Brand styling remains independent; backend and shared form extraction remain deferred.

## SEO, metadata and delivery

Checks cover each localized page: HTTP 200, correct HTML language, one H1, unique IDs, valid fragment targets, unique localized title/description, canonical URL, reciprocal NL/EN/TR plus x-default alternates, Open Graph/Twitter fields and valid WebSite/WebPage JSON-LD. Each localized sharing image returns a 1200 × 630 PNG with localized alternative text. The root redirects to Dutch, unsupported locales return 404, and icon/robots/sitemap endpoints respond successfully.

Eight environment/origin cases and five invalid-origin cases verified canonical configuration and index policy. Development, preview environments and loopback origins are noindex; a normal public production build is indexable. This was also checked against a temporary production server. The canonical public domain is configuration, not a deployment claim.

`pnpm install --frozen-lockfile --offline` and the root `pnpm check` validate the workspace. `pnpm audit --prod` reported zero advisories in all severity categories at review time. An advisory scan does not prove the absence of vulnerabilities.

Temporary browser audit helpers and test assets were removed from the application before the final build. No audit dependency was added to the workspace.

## Limits and remaining operational work

This review is not a WCAG conformance certification. A native screen-reader session, physical iOS/Android and broader browser checks remain unverified. Reduced-motion behavior was exercised with a simulated JavaScript media preference; the OS/browser media setting itself was not changed, and the CSS media rule was source-reviewed. No field Core Web Vitals or production traffic measurements exist yet.

Real contact delivery, production DNS/hosting, live domain verification and Search Console setup remain outside this frontend review. Linked family domains may not yet be published; the website states this. No ranking or business-outcome guarantee is made.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [localized page alternates](https://developers.google.com/search/docs/specialty/international/localized-versions), [noindex behavior](https://developers.google.com/search/docs/crawling-indexing/block-indexing).

## Circuit-footer follow-up — 8 December 2026

A decorative canvas circuit chamber now opens beneath the Agent wordmark on the first arrival at the native page bottom, shows layered data blocks, travelling signals and abstract paired-state orbits, then closes. The artwork does not represent live activity or a quantum-computing capability.

The sequence was inspected at 1280 × 720 and 390 × 844. Native-bottom activation, keyboard End, closure, rearming, upward-scroll release and return-to-bottom closure were exercised. An upward scroll pauses the chamber's height so the document does not shrink under the visitor; leaving the footer resets it. A 900 × 550 viewport verified the disabled/static branch. Reduced-motion, enlarged-text and expanded-spacing conditions are also checked in the source. Footer links remain outside the decorative canvas and no focus is moved by the animation.

The pixel ratio is capped, motion is bounded, hidden/offscreen loops pause and all frames/listeners/observers have cleanup. During an uninterrupted reveal only, the bottom edge is followed programmatically; upward input releases it. This is separate from the page's ordinary scroll interpolation. The root `pnpm check` covers the new component.

## Collective circuit field — 10 December 2026

The central block island has been replaced by small peer circuits spanning the full canvas width on three perspective planes. Signals connect neighbouring chips and bridge depth layers; no live agent activity is implied.

The two footer scenes share an unstyled reveal lifecycle in `common/component/footer-reveal.tsx`; their painters, palettes and surface CSS remain independent. The lifecycle also releases following on upward keyboard and touch input.

Production-build browser fixtures covered 1280 × 900 Dutch and 390 × 844 Turkish motion, simulated reduced motion in English, 320px enlarged text and expanded spacing, a short landscape viewport and an unavailable canvas context. Opening once at the native bottom, full-width coverage, upward-input release, stable paused height, return-to-bottom closure, uninterrupted closure and rearming all passed. All seven scenarios reported zero automated axe violations and no horizontal overflow after the Tool caption correction. Native-page keyboard End activation and the artwork were also inspected in the browser. Physical touch/device and native screen-reader testing remain outside this check.

The final root `pnpm check` and whitespace validation passed. Temporary local fixtures are outside the repository; no audit dependency, backend integration or deployment was added.
