# Family identity and frontend integration review

Review date: 10 December 2026.

## Identity

All seven applications consume the same unstyled `CoreMark` from `@core-initiative/common/component/core-mark`. Its six-surface kernel and Seed of Life scaffold have one geometry source. Site-specific dimensions, colours and animation remain local; specialist brand marks are unchanged.

Construct retains its circle-reveal animation with normalized path lengths and adjusted alignment for the new geometry. Cookie places its own flower beside the Core mark rather than over its centre.

## Links and shared information

The production HTML was checked across all 21 NL/EN/TR routes:

- Every page contains the shared decorative Core mark with identical geometry.
- Canonical URLs, language alternates, document languages, unique IDs and local fragments remain valid.
- Family navigation retains the selected locale. Explicit language-switcher links are allowed to change it.
- All 144 unique rendered family destinations resolve to the expected local production route; every brand is reachable from every other within two links through the Core hub.
- Construct's family descriptions now include usable studio links. Its footer Core link also retains the locale.
- Public navigation targets remain the registered production domains. Local route checks do not prove that hosting or DNS has been configured.

The family identity changes do not alter contact delivery. The subsequent shared contact integration and real inbox verification are documented in [contact delivery](contact-delivery.md). No database or dashboard is introduced.

## Accessibility regression

The family browser matrix covers all seven sites in Dutch, English and Turkish; a 320 px Turkish layout; expanded text spacing at 320 px; and a simulated reduced-motion preference at 390 px. Temporary axe-core fixtures remain outside the repository. Automated checks and browser accessibility snapshots are not native screen-reader tests.

Review fixes include Construct's full visible brand name as its content-derived accessible name, darker commerce-caption text, English language tagging for the Core signature's uppercase casing, and a contrasting Tool system caption on its dark mobile interface. Intentionally screen-reader-only text is excluded from the visible-clipping probe and remains included in semantic checks.

Root `pnpm check` validates shared configuration/components and all seven builds. Documentation links and whitespace are checked. The final 42-scenario matrix reported zero automated violations, horizontal overflow or clipped visible semantic text. Contrast over gradients, images and animated surfaces still includes manual-review limitations. This is not a WCAG certification.

## Native validation still pending

| Test | Status |
| --- | --- |
| Physical iPhone with Safari | Pending; not executed |
| Physical Android with Chrome/TalkBack | Pending; not executed |
| Native macOS VoiceOver reading/navigation | Pending; successful activation and speech output were not confirmed |

Do not infer a pass for these tests from viewport simulation, axe results or an accessibility-tree snapshot. No successful native screen-reader run is claimed.

When hardware and a tester are available:

1. Open each local or deployed site in NL, EN and TR. Confirm the Core signature remains distinct from the specialist mark and family links preserve the locale.
2. With the actual screen reader enabled, navigate headings, landmarks, links and form controls. Decorative marks/artwork should be skipped; controls need useful names and selected/expanded states.
3. Exercise the language disclosure, family navigation, studio controls and local message preview using the reader's navigation and activation commands. Confirm preview/status changes are announced and focus remains understandable.
4. Check portrait/landscape, enlarged text, zoom and the real OS reduced-motion preference. Confirm no essential content disappears during scroll scenes.
5. Use synthetic contact data only. Do not send an email-app draft during this frontend check. Record the device, OS, browser/reader version, locale and any reproducible failure.

Full release sign-off also requires the separate delivery/hosting work described in [architecture](architecture.md).
