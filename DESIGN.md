---
name: A & A Welfare Society
description: Warm-canvas editorial system adapted from the getdesign.md "Claude" design. Tinted cream canvas, serif display headlines at regular weight, a humanist sans for body, a muted coral accent used sparingly, and dark warm surfaces for inverse bands and the footer.
source: https://getdesign.md/claude/design-md
colors:
  coral: "#cc785c"
  coral-deep: "#a9583e"
  ink: "#141413"
  graphite: "#6c6a64"
  hairline: "#e6dfd8"
  paper: "#faf9f5"
  paper-2: "#efe9de"
  obsidian: "#181715"
  obsidian-2: "#252320"
  on-obsidian: "#a09d96"
typography:
  poster:
    fontFamily: "Cormorant Garamond, Garamond, Times New Roman, serif"
    fontSize: "clamp(42px, 7.4vw + 4px, 112px)"
    fontWeight: 500
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Cormorant Garamond"
    fontSize: "clamp(32px, 2.4vw + 22px, 56px)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.02em"
  statement:
    fontFamily: "Cormorant Garamond"
    fontSize: "clamp(24px, 1.1vw + 19.7px, 36px)"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "clamp(18px, 0.095vw + 17.63px, 19px)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "14px"
    fontWeight: 500
rounded:
  sm: 8px
  md: 12px
  lg: 20px
  button: 8px
---

## Where the tokens live

- Palette, fonts, display weight and tracking: the `:root` string in `app/layout.tsx`.
- Spacing, type sizes, radii and easing: `public/assets/system.css` (vendored, read-only). `<html data-radius="soft" data-buttons="solid">` selects 8/12/20px radii and 8px filled buttons.
- `app/globals.css`, `app/swiss.css` and `app/links.css` use the tokens through `var()` and define none of their own.

## How this project adapts the Claude design

- **Fonts.** Copernicus and StyreneB are licensed Anthropic typefaces. This site uses the documented open substitutes: Cormorant Garamond 500 for display, Inter for body, JetBrains Mono for labels.
- **No Anthropic marks.** The radial spike mark and the Claude wordmark are Anthropic's logo and are never used. The society's own logo (`components/Logo.tsx`) keeps its own colours.
- **Coral for actions is `coral-deep`.** `#cc785c` with white text is about 3:1, which fails WCAG AA for button labels. Buttons, links and accent text use `coral-deep` (`#a9583e`). Plain `coral` is kept for non-text decoration, such as the bar in the monogram plate.
- **No donation CTA.** The design's "coral call-out card" pattern is never used for fundraising (see PRODUCT.md).

## Overview

A warm, editorial page rather than a template: a tinted cream canvas (`paper`, #faf9f5), dark warm ink (#141413), serif headlines at regular weight with slight negative tracking, and a humanist sans for reading. Coral is the single accent, kept scarce. Depth comes from surface changes (cream → cream card → dark band), not shadows.

## Colors

- **paper** #faf9f5: the page floor. Never pure white.
- **paper-2** #efe9de: cards, plates and soft bands, one step darker than the canvas.
- **ink** #141413: headlines and primary text.
- **graphite** #6c6a64: secondary text, labels and captions (about 5:1 on paper).
- **hairline** #e6dfd8: 1px rules and borders on cream.
- **obsidian** #181715 / **obsidian-2** #252320: inverse bands and the footer. Text on them is `paper`; secondary text is `on-obsidian` #a09d96.
- **coral-deep** #a9583e: primary buttons, links and active states.
- **coral** #cc785c: decoration only (never text or a button fill).

## Typography

- Display (h1–h3, poster, statement): Cormorant Garamond 500, tracking -0.02em. Never bold; for emphasis, go bigger rather than heavier.
- Body: Inter 400; labels and emphasis 500.
- Labels, IDs and numbers: JetBrains Mono 500 at 14px.

## Layout and shape

- Spacing and type scale come from the kit. Section padding is `--sec-pad` (128px, 72px on phones).
- Radii: 8px for buttons and inputs, 12px for panels, 20px for cards.
- Elevation is surface colour first and shadows rarely: at most `0 1px 3px rgba(20,20,19,0.08)`. The one exception is the monogram plate, the page's only 3D object, which casts a long soft shadow.

## Motion and depth

- **The monogram plate is the focal moment.** It is a stack of layers in real 3D (grid, guides, each A, the dot, the coral bar), tilted at rest. On load it swings up from an exploded view: the two A's arrive from opposite sides and meet, then the shared bar draws across them. Two families, one bar. With a mouse it tilts toward the pointer; on touch screens the same assembly is tied to scroll.
- **Supporting moments are scroll-linked and stop when the scroll stops:** the seal lands on "On the record" like a stamp, and each aim unfolds toward the reader. They use `animation-timeline: view()`. Browsers without it show the content still and in place.
- Easing is `--ease-out`. Content is never hidden by default.
- **Reduced motion:** the plate lies flat with no depth or tilt, and nothing animates on scroll.

## Do

- Anchor every page on the cream canvas and alternate surfaces between bands (cream → cream card → dark).
- Keep coral scarce: the primary action, the active state, one decorative stroke.
- Keep display type at weight 500 with negative tracking.

## Don't

- Don't use cool greys, pure white or blue/cyan accents.
- Don't bold the serif.
- Don't use `#cc785c` for text or under white text.
- Don't add a fourth surface tone.
