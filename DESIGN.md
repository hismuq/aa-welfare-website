---
name: A & A Welfare Society
description: Deep teal fading to light, two glass circles cropped by the page edge with the motto’s last word on their gold meeting point, and a calm serif voice set like a broadsheet.
colors:
  abyss: "#021F1E"
  deep: "#063C39"
  society-teal: "#0B5A55"
  fade: "#6FA79E"
  mist: "#E6F0ED"
  pale: "#F4F8F7"
  ink: "#12211F"
  muted: "#4E5F5B"
  on-teal: "#D3E6E1"
  foil-gold: "#E2B65C"
  seal-gold: "#C8932E"
  rim-cyan: "#7EF0E0"
  rim-rose: "#FF9FC4"
  rim-gold: "#F3D68E"
typography:
  poster:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "min(clamp(48px, 8.4vw + 7px, 128px), 12.5vw)"
    fontWeight: 350
    lineHeight: 0.92
    letterSpacing: "-0.025em"
    fontVariation: "'opsz' 72"
  display:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(48px, 4.19vw + 31.66px, 92px)"
    fontWeight: 350
    lineHeight: 0.98
    letterSpacing: "-0.025em"
    fontVariation: "'opsz' 72"
  headline:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(34px, 1.714vw + 27.31px, 52px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  statement:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(30px, 0.952vw + 26.29px, 40px)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Newsreader, Georgia, serif"
    fontSize: "clamp(24px, 0.381vw + 22.51px, 28px)"
    fontWeight: 400
    lineHeight: 1.15
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(19px, 0.381vw + 17.51px, 23px)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(18px, 0.095vw + 17.63px, 19px)"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.35
  identifier:
    fontFamily: "Atkinson Hyperlegible Mono, ui-monospace, monospace"
    fontSize: "0.95em"
    fontWeight: 500
    letterSpacing: "0em"
rounded:
  sm: "10px"
  md: "16px"
  lg: "24px"
  pill: "999px"
spacing:
  s-1: "4px"
  s-2: "8px"
  s-3: "12px"
  s-4: "16px"
  s-5: "24px"
  s-6: "32px"
  s-7: "48px"
  s-8: "64px"
  s-9: "96px"
  section: "96px"
  section-phone: "64px"
components:
  button-primary-on-dark:
    backgroundColor: "{colors.pale}"
    textColor: "{colors.society-teal}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  button-primary-on-light:
    backgroundColor: "{colors.society-teal}"
    textColor: "{colors.pale}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  button-glass:
    textColor: "{colors.pale}"
    rounded: "{rounded.pill}"
    height: "52px"
    padding: "0 26px"
  button-contact:
    backgroundColor: "{colors.foil-gold}"
    textColor: "{colors.abyss}"
    rounded: "{rounded.pill}"
    height: "44px"
    padding: "0 20px"
  glass-panel:
    rounded: "{rounded.lg}"
    padding: "28px 30px"
  aim-panel:
    rounded: "{rounded.lg}"
    padding: "28px"
---

<!-- SEED: established with the owner before implementation (spec: docs/superpowers/specs/2026-11-30-calm-teal-redesign-design.md); re-run /impeccable document once the build lands to capture the shipped tokens and regenerate .impeccable/design.json. -->

# Design System: A & A Welfare Society

## Overview

**Creative North Star: "Two circles, one society"**

The site opens in deep water: a teal that starts almost black at the top of the screen and clears to a pale mist, like light reaching down through a calm pool. Two large glass circles hang in it, cropped by the top and right of the page, overlapping the way the two A's of the logo share one crossbar. Where they overlap, the Society's gold glows, and the motto's last word, "together.", is set alone at the right edge so it rests on that light. They are the two families who founded it, and the whole page is about what they hold in common.

The page is typeset like a broadsheet front page: one 128px poster headline set flush left with its last word set right, a hairline folio under it (the intro at the left, the two actions at the right), and a dateline with the registration number at the hero's foot. Below it, seven beats that never share a shape: a statement beside a frosted sheet, a ruled index on deep teal, an imprint list with its heading in the right margin, a four-cell strip, a tall column of quoted clauses that pours into deep, and a close where the circles rise again from the bottom-left corner.

The voice is a calm serif (Newsreader) set large and upright, with Atkinson Hyperlegible underneath for every word a member has to read: the body, labels and buttons. Older members still get 18–19px text with real contrast; the serif only carries headlines and the About statement. Facts sit on frosted glass panels rather than ruled ledger lines, but they stay facts: the registration panel is titled "On the record", and nothing on the page is invented.

Motion is slow and optional. The circles drift like breathing, part as you scroll away from the first screen, and meet again at the contact section, where the gold brightens. Everything moves on transform and opacity, everything goes still under reduced motion or on a phone, and nothing depends on JavaScript to be readable.

Reference: Polpharma Biologics (Awwwards Site of the Day, 25 November 2026), chosen by the owner. Rejected: the previous "Stamped Register" (too plain to the owner), a bound book, a poster and a line-drawn neighbourhood.

**Key Characteristics:**
- A deep-to-light teal fade on the first screen, a light-to-deep fade before the close.
- Two overlapping glass circles with a gold lens, cropped by the page's corners: the one signature shape. The motto's last word rests on their meeting point.
- No section repeats its neighbour's shape; nothing is centred.
- Newsreader, upright and large, for headlines; Atkinson for reading.
- Frosted glass panels for facts; soft teal shadows; pill buttons.
- Fine static grain on teal grounds; slow, pausable motion.

## Colors

A teal world from abyss to mist, with gold kept for light and for the seal.

### Primary
- **Society Teal** (the logo's teal): links, focus rings and the primary button on light grounds, and the middle of every fade.
- **Abyss**: the top of the first screen, the bottom of the contact section, the browser theme colour, and the backing of the glass pill and the phone action bar.
- **Deep**: the ground of dark sections (What we do, the contact section).

### Secondary
- **Foil Gold**: the Contact pill, the glow where the circles overlap, and text selection. Never body text on a light ground.
- **Seal Gold**: only inside the seal and the logo mark.

### Tertiary
- **Rim Cyan, Rim Rose, Rim Gold**: the iridescent edge of the glass circles, and nothing else. Rim Gold also warms the overlap glow.

### Neutral
- **Pale**: the light page ground.
- **Mist**: where the hero fade ends, tinted section grounds and the members' note.
- **Fade**: the one stop between Society Teal and Mist in the hero fade.
- **Ink**: all text on light grounds.
- **Muted**: field names, notes and roles on light grounds.
- **On-Teal**: secondary text on dark grounds.

### Named Rules
**The Light Is Gold Rule.** Gold is light, not paint: it glows in the overlap, fills the one Contact pill, and stays inside the seal. It never sets running text on a light ground.

**The Rim Only Rule.** The three rim colours exist only on the circles' edges. If a rim colour appears anywhere else, it is a bug.

**The Dark Behind Words Rule.** White or On-Teal text sits only where the fade is still Society Teal or darker, or on its own dark backing. The first screen holds teal until 168px above its foot, so the folio always sits on teal and only the ink dateline sits on the fade-to-mist band. Measure against the pixels actually behind the text, including the gold lens under the last word (large text, 3:1 at least; 3.9:1 measured).

## Typography

**Display Font:** Newsreader (with Georgia, serif), loaded through `next/font` with its optical-size axis
**Body Font:** Atkinson Hyperlegible Next (with system-ui, sans-serif)
**Label/Mono Font:** Atkinson Hyperlegible Mono (with ui-monospace), for copyable identifiers only

**Character:** A literary serif for what the Society says, and a typeface drawn for low-vision readers for everything a member must read or tap. The serif is the voice; Atkinson is the help.

### Hierarchy
- **Poster:** the first screen's headline, "Serving our neighbourhood, together.", and "Talk to the Society". Nothing else. The headline's last word is split off in the component and set as its own right-aligned line, so a volunteer can still edit the motto in one place.
- **Display:** kept as a token; nothing uses it today.
- **Headline:** section headings (What we do, Committee, Membership) and the About statement.
- **Statement:** the registration number inside the record sheet (lining figures), the three aim titles and the four memorandum clauses.
- **Title:** the sheet title ("On the record"), the committee names, the "How funds are used" heading in its margin, and the phone number.
- **Lead:** the aim texts and the membership values.
- **Body:** the first screen's intro line, register entries, roles and running text.
- **Label:** field names, notes, the dateline and the legal line, in sentence case.
- **Identifier:** the NGO Darpan ID and the phone number.

### Named Rules
**The Upright Voice Rule.** Headlines are upright. No italic words, no coloured or gradient words, no eyebrow above them.

**The Weight Floor Rule.** Newsreader runs at 350 only at 48px and above; anything smaller is 400 or heavier, so thin hairlines never reach older eyes at small sizes. The poster drops to 400 below 390px wide, where it falls under 48px.

**The Copyable Identifier Rule.** Only the NGO Darpan ID and the phone number are set in the mono. Money never goes in it (it has no ₹).

## Layout

The kit's `.wrap` container (1280px max; 80px side margins from 1024px, 48px from 640px, 24px on phones) and its 12-column grid hold every section.

- **First screen:** the full viewport, capped at 900px, laid on the 12-column grid. The poster headline runs across all twelve columns, three lines, flush left with "together." set right. The circles sit behind the headline's row, bleeding 12vw past the right edge (30vw on phones), so the page crops them at the top and right. Under a hairline, the folio: the intro in columns 1–5 and the two pills right-aligned in columns 7–12 from 1024px (stacked full width on phones). At the foot, the dateline ("Registered No. …" and the locality) in columns 1–5 on the fade-to-mist band. No scroll cue; the glass pill is the route to the record. On a 390px phone the intro ends by about 47% of the screen and both pills by about 64%, each on its own backing.
- **About and the record:** the statement in columns 1–6 at Headline size, the frosted "On the record" sheet in columns 8–12 with the registration number set at Statement size as its first row, stacking statement-first below 1024px.
- **What we do:** a ruled index on deep teal lit from the top-right: three rows, the title in columns 1–6 at Statement size and the text in columns 7–11, stacked below 1024px. No cards.
- **Committee:** an imprint list in columns 1–7 (name left, role right on one rule from 768px, stacked below), with the heading in columns 10–12. The list grows by one rule per entry in `lib/site.ts`; nothing depends on the count.
- **Membership:** the heading in columns 1–3 and a four-cell hairline strip in columns 5–12 (two by two from 640px, one column below).
- **How funds are used:** the heading at Title size in columns 1–3 and the four clauses at Statement size in columns 4–12; the section's last 256px fade pale to mist to deep so the page descends into the close.
- **Contact:** the poster title, then a reach group (WhatsApp pill, the phone number at Title size, email) in columns 1–5 and the office in columns 7–12; the second pair of circles rises from the bottom-left corner with the gold lens under the legal line.

Sections are as tall as their content. Section padding is 96px (64px below 640px).

## Elevation & Depth

Depth comes from light and glass, not from grey shadows. Glass panels on light grounds are frosted pale (62% opacity) with a 1px near-white rim and one soft teal shadow (`0 24px 60px -24px`, Deep at 35%). Aim panels on deep grounds are a faint white gradient (12% to 3%) with a 16% white rim and no shadow. The circles carry their own inner light and the gold lens glow. A fine static grain (about 7% opacity, overlay) sits on every teal ground, under the text.

### Named Rules
**The Three Blurs Rule.** `backdrop-filter` is used on exactly three things: the scrolled header, the "On the record" panel and the first screen's glass pill. Never on a full-screen layer, and never over moving content on a phone.

**The Teal Shadow Rule.** Shadows are tinted with Deep, soft and low. Never grey, never stacked.

## Shapes

Circles and soft rectangles. Buttons and nav items are pills (999px). Glass and aim panels have 24px corners, and smaller tiles have 16px or 10px. The two glass circles are the only large round forms; the seal is the only small one and is never cropped. Rules are 1px.

## Components

### Buttons
- **Shape:** pill (999px), 52px tall in the first screen and 48px elsewhere, Atkinson 500 at body size. The kit's trailing chevron is switched off.
- **Primary on dark:** a pale pill with Society Teal text.
- **Primary on light:** a Society Teal pill with pale text.
- **Glass:** pale text on Abyss at 72% with a 40% white rim and a light blur. It reads at 4.5:1 or better whatever is behind it.
- **Contact:** a Foil Gold pill with Abyss text, only in the header.
- **Hover / Focus:** the kit's motion layer (150ms in, 120ms out; a 1px rise with a fine pointer; a press drops 1px). Focus is a 2px outline offset 3px, in the ground's action colour: pale on dark, teal on light.

### Glass panels
- **Corner Style:** 24px.
- **Background:** frosted pale on light grounds; a faint white gradient on deep grounds.
- **Content:** a Newsreader title, then register rows (field name in Muted label type, entry in body type, 1px rules between).
- **The record panel** carries the real seal on its top corner, tilted −8°.

### Dateline
A hairline-topped label line at the first screen's foot in Ink: "Registered No." plus the registration number, then the area and city, as two spans with a gap (never joined with a dot). It puts the proof above the fold.

### Navigation
- **At rest:** transparent over the first screen. The white logo mark and the full name "A & A Welfare Society" (wrapping on two lines at 320px, never shortened), nav pills on a translucent abyss, and the gold Contact pill on the right.
- **Scrolled:** a frosted abyss bar (78%) that fades in over the first 120px of scroll.
- **Phone:** the kit's round menu button opens the sheet, and the fixed action bar keeps "Send a WhatsApp message" in reach until the contact section.

### Glass circles (signature)
Two overlapping circles in one inline SVG: clear centres, light rims, a thin iridescent arc on the inner edges and a blurred gold lens where they overlap.
- **Hero variant:** clear glass (fill edge 16%, rims up to 62%) because the headline crosses it; a 1000 × 620 view box pinned to the headline's row and bled past the right edge, so the lens lands under "together." at every width. Circle A enters from the top-right behind the nav; circle B shows as a crescent at the right edge.
- **Contact variant:** today's fuller glass, rising from the bottom-left corner, cropped by the left and bottom edges.
- **Drift:** they drift over 18–22s, using the kit's loop with its pause button. The drift runs only with JavaScript, at 640px and wider, and without reduced motion.
- **Scroll:** the hero pair slides 8vw right and fades to 35% over the first screen's height, and its gold dies out over the first 60vh; the contact pair slides together from 120 units apart and its gold brightens as the section enters. The aim rows light from 72% to full as each reaches the middle of the screen. All scroll-driven CSS behind `@supports`; without support the circles rest overlapped with the gold at full strength.
- **Pointer light:** with a fine pointer and no reduced-motion preference, a soft pale glint (10%) follows the cursor inside circle A. One small client component writes two custom properties; nothing else reacts.
- **Opening:** once on load, the circles slide in 60px from the right and the poster, folio and dateline rise 160ms apart, all within 1s, CSS only.

## Do's and Don'ts

### Do:
- **Do** keep body text at 18–19px with 1.55 line height.
- **Do** keep one tap to WhatsApp on the first screen at every width.
- **Do** keep every registration fact on the home page, in the "On the record" panel straight after the first screen.
- **Do** move only transform and opacity, finish the opening within 1s, and make everything still under reduced motion.
- **Do** keep tap targets at least 48px tall.

### Don't:
- **Don't** put italic words or gradient text in headlines.
- **Don't** use rim colours or gold anywhere outside the rules above.
- **Don't** blur large areas or animate the grain.
- **Don't** add photographs that are not the Society's own; empty photo slots stay empty.
- **Don't** add numbered markers to things that are not a sequence, tracked all-caps eyebrows, or arrows after every link.
- **Don't** centre a section, bring back the scroll cue, or put the aims, the committee or the membership facts in cards.
- **Don't** shorten the Society's name anywhere.
