---
name: A & A Welfare Society
description: The Society's own register, typed for older eyes and stamped with its seal.
colors:
  register-white: "#FBFCFB"
  register-tint: "#EEF4F1"
  register-ink: "#12211F"
  register-muted: "#4E5F5B"
  register-rule: "#CFDBD7"
  society-teal: "#0B5A55"
  society-teal-deep: "#08433F"
  seal-gold: "#C8932E"
  foil-gold: "#E2B65C"
  cover-muted: "#C4D8D3"
typography:
  display:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(48px, 5.333vw + 27.2px, 104px)"
    fontWeight: 650
    lineHeight: 0.98
    letterSpacing: "-0.025em"
  statement:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(28px, 1.905vw + 20.57px, 48px)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(22px, 0.952vw + 18.29px, 32px)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "clamp(20px, 0.571vw + 17.77px, 26px)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-0.02em"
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
  small:
    fontFamily: "Atkinson Hyperlegible Next, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.5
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
  button: "2px"
  sm: "4px"
  md: "6px"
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
  button-primary:
    backgroundColor: "{colors.society-teal}"
    textColor: "{colors.register-white}"
    rounded: "{rounded.button}"
    height: "48px"
    padding: "0 24px"
  button-on-cover:
    backgroundColor: "{colors.register-white}"
    textColor: "{colors.society-teal}"
    rounded: "{rounded.button}"
    height: "48px"
    padding: "0 24px"
  button-secondary:
    textColor: "{colors.register-ink}"
    height: "48px"
    padding: "0 8px"
  register-label:
    textColor: "{colors.register-muted}"
    typography: "{typography.label}"
  register-entry:
    textColor: "{colors.register-ink}"
    typography: "{typography.body}"
    padding: "12px 0"
  record-block:
    backgroundColor: "{colors.register-tint}"
    padding: "8px 24px"
---

# Design System: A & A Welfare Society

## Overview

**Creative North Star: "The Stamped Register"**

The site is the Society's own register entry. Every fact sits under a named field in a ruled margin, the way the Registrar and NGO Darpan record it, and the entry is stamped once with the Society's real seal. A member arriving from WhatsApp reads the name, the number and the WhatsApp button in one glance; an official or a bank reads the same page as a record they can check line by line.

The type is chosen for the Society's oldest members. Atkinson Hyperlegible Next was drawn for low-vision readers, and it is set large with real contrast. The two identifiers someone would copy into a form or a dialler, the NGO Darpan ID and the phone number, are typed in its mono. The page is flat and white like a register leaf, ruled in the Society's teal, and it closes on a teal cloth cover with gold foil lettering, the one place where colour owns a whole region.

Motion is one act: the seal presses down once on first load. The margin line, the name and the entries are simply there; nothing else moves on its own. Beyond that there are only the kit's small responses to a pointer or a press: buttons step and press, nav underlines draw in, and the phone menu slides open.

Imagery: there are no photographs yet, so the seal and the logo mark are the only images. The two photo slots (`public/photos/work.jpg`, `public/photos/committee.jpg`) render nothing until the Society supplies its own pictures: 4:5, daylight, real members at real work, ungraded, in a hairline frame. The share image (`public/share.jpg`, 1200 x 630) is a capture of the hero register entry itself, with its provenance embedded.

Assumptions: the brand feel comes from PRODUCT.md (plain, modest, neighbourly; never a charity appeal), no reference sites were given, and the site is English only.

Explored and set aside: *Street signboard* (condensed Archivo on teal and mustard enamel blocks; louder than modest, and reads like a shop), *One crossbar* (a scroll-drawn gold line taken from the logo; abstract, and needs scroll scripting), and the previous Geist build (5.4/10 on an Awwwards-style review: generic, and its one-screen sections left most screens empty).

**Key Characteristics:**
- A ledger margin: field names on the left, entries on the right, a 2px margin line between them.
- One stamp: the real seal, once, in the hero (and once on `/links`).
- Large-print type: 18–19px body, 104px display, Atkinson throughout.
- A flat white leaf with hairline rules: no shadows, no cards.
- One committed colour field: the teal cover that closes the page.

## Colors

A white register leaf ruled in the Society's teal, with gold kept for the seal and the cover's foil.

### Primary
- **Society Teal**: the logo's teal. The margin line on the leaf, links, the primary button, focus rings, the `/links` icons, and the ground of the closing cover. 7.8:1 on Register White.
- **Society Teal Deep**: the cover's surface token, a step darker than the cover ground, held for a raised region on the cover. Nothing in the current build paints it, and button hover is not this token.

### Secondary
- **Seal Gold**: the logo's gold, only inside the seal and the mark. Never text: 2.7:1 on white.
- **Foil Gold**: the gold of the white logo. On the cover only: the display line, the cover's margin line, and the selection colour there (4.2:1 on teal, large text only). On the leaf it appears only mixed half into white as the text-selection highlight.

### Neutral
- **Register White**: the page ground, about three quarters of the page; also the text and button fill on the cover.
- **Register Tint**: the membership record block and the members' note on `/links`.
- **Register Ink**: all running text and headings (16:1). A full-ink 1px rule tops each aim and underlines each signatory name.
- **Register Muted**: margin field names, section notes and the legal line.
- **Register Rule**: the 1px hairlines between entries and between sections. On the cover the hairlines are white at 24%.
- **Cover Muted**: field names and the legal line on the teal cover.

### Named Rules
**The Gold Is Ink Rule.** Seal Gold lives inside the seal and the mark, and Foil Gold lives only on the teal cover. Neither is ever text on white.

**The One Field Rule.** The teal cover is the only region that colour owns. Everywhere else, teal is a line, a link or a button.

## Typography

**Display Font:** Atkinson Hyperlegible Next (with system-ui, sans-serif), loaded through `next/font`
**Body Font:** Atkinson Hyperlegible Next (the same family, weights 400 to 650)
**Label/Mono Font:** Atkinson Hyperlegible Mono (with ui-monospace), for copyable identifiers only

**Character:** One family drawn so that no letter can be mistaken for another (Braille Institute, for low-vision readers), used large. The mono is the typed register: it carries only what a reader would copy into a form or a dialler.

### Hierarchy
- **Display** (650, 48px at 390 to 104px at 1440, line height 0.98, -0.025em): the Society's name in the hero, and the foil line on the cover. Nothing else.
- **Statement** (500, 28px to 48px, 1.2, at most 32ch): the About statement, alone in its section.
- **Headline** (650, 22px to 32px, 1.1): section side heads in the margin column, and the `/links` and 404 page titles.
- **Title** (650, 20px to 26px, 1.2): the three aims. Signatory names use the same size at 600 with -0.01em.
- **Lead** (400, 19px to 23px, 1.45): the memorandum clauses under "How funds are used".
- **Body** (400, 18px to 19px, 1.55): register entries and running text.
- **Small** (400, 16px, 1.5): desktop nav links from 1280px and the members' note on `/links`.
- **Label** (500, 15px, 1.35, sentence case): margin field names, section notes, signatory roles and the legal line.
- **Identifier** (Mono 500, 0.95em of its context, no tracking): the NGO Darpan ID and the phone number.

Sizes run in straight lines from 390px to 1440px wide.

### Named Rules
**The Copyable Identifier Rule.** Only the NGO Darpan ID and the phone number are set in the mono. The registration number, dates, addresses and fees stay in the text face; the mono has no ₹, so money never goes in it.

**The Plain Headline Rule.** Headlines are sentence-case statements of fact: no coloured, italic or gradient words, and no eyebrow above them.

## Layout

The kit's `.wrap` container (1280px max, with 80px side margins from 1024px, 48px from 640px and 24px on phones) holds a 12-column grid (24px gutters, 12px on phones). From 1024px the register splits it 3 / 9: field names and section heads in columns 1–3, entries in columns 4–12, and the 2px margin line drawn on the boundary between them. Below 1024px the margin line sits in the left side margin, half a gutter in from the edge, and each field name stacks above its entry.

Sections are as tall as their content, never a forced screen. Section padding is 96px on desktop and 64px below 640px, with a hairline between sections; the About section alone gets 1.5 times that padding, so its one statement stands in open space. Inside an entry there is 4px between field name and value and 12px above and below, with a hairline beneath. Each section has its own shape: a name-and-entries hero, one large statement, three aims side by side (from 768px), a signatory list (2 columns from 640px, 3 from 1280px), a tinted record, a list of clauses, and a teal cover.

Hero at 1440 (columns 1–3 | 4–9 | 10–12):
```
 (mark) A & A Welfare Society      Work  Committee  Membership  Contact   [Send a WhatsApp message]
 ────────────────────────────────────────────────────────────────────────────────────────────────────
 Name          ┃ A & A Welfare Society                       (display, 104px)
               ┃ ──────────────────────────────────────────────────
 Registration  ┃ 316 of 2023, 19 September 2023                 .-~~~~~~~-.
 Act           ┃ Telangana Societies Registration Act, 2001    /   SEAL    \
 NGO Darpan ID ┃ TS/2023/0373333                (mono)        |  -8°,     |
 Works on      ┃ Education, elder care and community welfare   \ multiply /
 Funded by     ┃ Its members and their families                 '-.......-'
               ┃ [Send a WhatsApp message]   Check on NGO Darpan
```

Hero at 390:
```
 (mark) A & A Welfare Society  [menu]
 ┃ A & A Welfare            .-~~~-.
 ┃ Society    (48px)       ( SEAL  )  120px, top right
 ┃                          '-...-'
 ┃ Registration
 ┃ 316 of 2023, 19 September 2023
 ┃ Act / NGO Darpan ID / Works on / Funded by
 ┃ [Send a WhatsApp message]
 ┃ Check on NGO Darpan
 [Send a WhatsApp message]   (fixed action bar)
```

The "Name" field label appears beside the h1 from 1024px only; on phones the name stands without it.

The cover at 1440 (full-bleed teal field, foil margin line):
```
 ████████████████████████████████████████████████████████████████████████████████
 ██            ┃ Talk to the Society                 (foil gold, display)      ██
 ██ WhatsApp   ┃ [Send a WhatsApp message]                                     ██
 ██ Call       ┃ +91 70323 70071   (mono)                                      ██
 ██ Email      ┃ aandawelfaresociety@gmail.com                                 ██
 ██ Office     ┃ Tolichowki ... Get directions                                 ██
 ██            ┃ Registered as ..., No. 316 of 2023 ...        © 2026 ... Links ██
 ████████████████████████████████████████████████████████████████████████████████
```

`/links` and the 404 are a single 440px column on a white leaf, with the same 2px teal margin line half a gutter to its left. `/links` carries the 104px seal at the top right of its head, a 56px call button, and ruled 60px link rows.

### Named Rules
**The Margin Rule.** Every fact on the home page sits in the register grammar: field name in the margin, entry to its right, rule beneath.

**The Content Height Rule.** No section is padded out to fill a screen. This overrides the kit's one-screen rhythm.

## Elevation & Depth

Flat, with no shadows anywhere. Depth comes from rules (the hairlines between entries, the full-ink rules over aims and signatories, and the 2px margin line) and from the seal, which is multiplied onto the page like ink.

**The Flat Leaf Rule.** If something needs to stand out, give it a rule, a size or the teal; never a shadow, a glow or a card.

## Shapes

Rectangles and one circle. Buttons are near-square (2px corners), photo frames have 2px corners and a 1px Register Rule outline, and the tinted record block has square corners. There are no cards or pills. The 4px and 6px radii are the kit's sharp-mode defaults: 4px rounds the nav links, and the register itself uses neither. The seal is the only round form, and it is never cropped. Rules are 1px; the margin line is 2px.

## Components

### Buttons
- **Shape:** near-square corners (2px), 48px tall, weight 500 at body size, 24px side padding. The `/links` call button is 56px tall.
- **Primary:** Society Teal fill, Register White text.
- **Hover / Focus / Press:** from the kit's motion layer, hover mixes the fill 84% toward the ground (a lighter teal on the leaf), easing in over 150ms and out over 120ms; with a fine pointer the button rises 1px. A press drops it 1px and shrinks it to 0.985 over 90ms. Under reduced motion only the colour changes. Focus is a 2px outline in the ground's action colour, offset 3px: Society Teal on the leaf, Register White on the cover.
- **On the cover:** inverted, a Register White fill with Society Teal text.
- **Secondary:** a text link at button height, underlined 4px below the baseline in ink at 20%; the underline darkens to the text colour on hover, and the link does not rise.

### Navigation
A white bar: the 28px mark and name on the left, four section anchors (Work, Committee, Membership, Contact) at 15px weight 500 (16px from 1280px) with a 2px underline that draws in from the left on hover and focus, and the primary button on the right. No dropdowns. Below 1024px the kit's menu toggle opens the anchors; below 640px a fixed action bar keeps "Send a WhatsApp message" within reach and the bar's own button is hidden.

### Register entry (signature)
A description-list row: the field name (Label, Register Muted) and the entry (Body, Register Ink, line height 1.45), with a Register Rule hairline beneath and one above the first row. From 1024px, in the hero and on the cover, the field name takes columns 1–3 and the entry columns 4–9. In the membership record the row splits 1 : 1.5 at every width, on Register Tint, with tabular figures and no rule under the last row.

### Seal stamp (signature)
The real seal (`/seal.svg`, Society Teal with Seal Gold, lettering outlined to paths), rotated -8° with `mix-blend-mode: multiply`. Below 1024px it sits at the top right of the hero at 120px to 168px (clamped) and the name leaves room for it; from 1024px it stands in columns 10–12 beside the entries at 240px to 300px (clamp, 21vw). On first load it presses down once: 520ms, `cubic-bezier(.5, 0, .2, 1)`, starting 350ms in, from no opacity at 1.18 scale to full opacity at 0.97 (55%) and then 1. Under reduced motion it is shown at rest. It never repeats and never runs on scroll. On `/links` the same stamp runs at 104px, 200ms in.

### Cover
A full-bleed Society Teal field closing the page, with its own Foil Gold margin line: a Foil Gold display line, Register White entries in the same margin grammar (field names in Cover Muted, hairlines at 24% white), the inverted primary button, underlined links (1px at half strength, 2px and full strength on hover) and the legal line.

## Do's and Don'ts

### Do:
- **Do** keep body text at 18–19px with 1.55 line height, ink on white (16:1).
- **Do** put every registration fact and the WhatsApp button above the fold on a 390px phone.
- **Do** keep load motion to the one seal stamp, under 1s in total, using transform and opacity only; everything else that moves answers a pointer, a key or a press.
- **Do** check that ₹ renders in the text face whenever the fonts change.
- **Do** keep tap targets at least 48px tall.

### Don't:
- **Don't** pad sections out to a full screen, as the kit does by default; content sets the height.
- **Don't** use shadows, gradients, glass, cards, icon tiles or stats rows.
- **Don't** use tracked all-caps eyebrows, numbered markers on things that are not a sequence, arrows after every link, or meta strings joined with middle dots.
- **Don't** set gold text on white, or any text on Seal Gold.
- **Don't** fade or rise anything else on load or scroll; the seal stamp is the only entrance, and the kit's hero entrance stays off (no `data-enter`).
- **Don't** use stock photos as the Society's work; empty photo slots stay empty.
- **Don't** bring back the kit's word-highlight moment, which starts the text at 50% grey.
