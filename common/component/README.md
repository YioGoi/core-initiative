# Shared components

`useFooterReveal` provides the unstyled native-bottom lifecycle used by the Agent and Tool footer scenes:

```tsx
import { useFooterReveal, type FooterFrame } from "@core-initiative/common/component/footer-reveal";
```

Each host supplies a canvas painter and owns its CSS. The hook manages bounded opening/hold/closure phases, upward-input release, revisit rearming, capped canvas resolution, visibility suspension and accessible motion fallbacks. It writes `--reveal-height` and `--reveal-progress` to the root and exposes `data-phase`, `data-enabled` and `data-reveals` for lifecycle checks. Roots must be decorative (`aria-hidden="true"`) and contain no interactive controls. The scene must remain zero-height without JavaScript.

Shared form elements and behavior remain planned. Brand fonts, colours, spacing, shadows and artwork stay in each application's style guide.
