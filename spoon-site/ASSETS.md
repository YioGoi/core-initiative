# Spoon asset provenance

Created on 8 December 2026 for the local Spoon prototype. Both images were generated with the built-in imagegen tool, not the CLI/API fallback. They are original concept artwork rather than photographs of client projects.

## Workspace assets

- `public/images/sunrise-meadow.webp` — 1942 × 809; 128,650 bytes; opaque panoramic sunrise meadow.
- `public/images/prismatic-loop.webp` — 1536 × 1024; 232,436 bytes; a dichroic glass ribbon with its generated alpha channel preserved.

The selected PNG originals remain under `/Users/ydogan/.codex/generated_images/01a1efe1-996a-7ec2-b889-427bd6863912/`:

- Meadow: `exec-138ef3d1-0a2d-4a26-9484-a6c4c0bd3099.png`.
- Glass: `exec-60196524-2e25-41f3-9176-8c6ffeee1c97.png`.

Project copies were encoded as WebP at quality 86 / alpha quality 95 with temporary tooling outside the repository. No image tooling dependency was added to the workspace.

## Exact generation prompts

### spoon-meadow

Transparent background: false.

> Use case: photorealistic-natural. Asset type: panoramic background for Spoon, a playful creative atelier website. Primary request: a radiant, hopeful sunrise in nature, full of delicate spectral colours in the light. Wide landscape 2.4:1. Airy pale blue sky occupies the upper two thirds, soft apricot and lilac clouds, a warm sun near the right side of the horizon. Soft rolling green hills and a meadow of tiny violet and coral wildflowers occupy the lower third, light morning mist between the distant hills. Luminous, tactile, almost cinematic editorial photography with fine natural grain; spacious and quietly extraordinary. Palette: cornflower blue, lavender, peach, fresh grass green, sunlight yellow. Gentle believable prismatic light, no literal rainbow stripe. Leave the left and upper areas simple enough for dark website typography. No people, buildings, water, products, typography, logos or watermark.

### spoon-light-loop

Transparent background: true.

> Use case: stylized-concept. Asset type: transparent foreground artwork for a creative atelier website. One sculptural, flowing ribbon of thick dichroic glass curls into an irregular open loop, like a softly bent strip caught mid-transformation. It has a large hollow centre and an elegantly tapering end, an intriguing physical art object rather than a perfect torus. Sunlight refracts through it into coral, sky blue, lavender, pale yellow and vivid turquoise, with beautifully polished edges and translucent layered thickness. Premium physical 3D material study, slightly tilted three-quarter view, the entire object visible with generous margin. Genuinely transparent background, isolated object only, no floor, no pedestal, no cast background shadow, no text or logo.

## Fonts and native artwork

Bricolage Grotesque and Manrope were downloaded from the official [Google Fonts repository](https://github.com/google/fonts) and compressed from their complete variable TTFs into WOFF2. The SIL Open Font Licenses are included beside them. SharingMono.ttf and its OFL license are reused from the existing project for server-side sharing-card generation.

The Spoon mark, Core seed mark, material studies, light-playground artwork, sunset geometry and sharing-card shapes are authored in native SVG/CSS. Downloaded playground SVGs contain only the selected local composition, with no external image, font or script dependency.
