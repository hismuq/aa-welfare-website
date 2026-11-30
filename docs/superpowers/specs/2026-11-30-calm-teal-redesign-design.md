# Calm teal redesign: design

- Date: 2026-11-30
- Branch: `feature/award-homepage-redesign-muqeet` (continued; see Decisions)
- Ticket: none, by the owner's choice
- Approved look: `.superpowers/brainstorm/68435-1796023124/content/glass-direction.html` (local mockup, not committed), with the headline set upright, not italic
- Superseded in part: after Task 5 the owner removed the Committee and Membership sections, the office address and the phone number. Where this spec describes them, PRODUCT.md and DESIGN.md are current.

## Intent

The owner wants the Society's website to look like an award winner (Awwwards, CSS Design Awards). The current "Stamped Register" design (flat white ledger, ruled margin, seal) reads to them as plain. They also turned down three richer register variants: a bound book, a poster and a line-drawn neighbourhood.

From a gallery of nine Awwwards winners from October and November 2026, the owner picked two:

- **Polpharma Biologics** (Site of the Day, 25 Nov): deep teal fading to pale, slow-moving glass spheres, an elegant serif headline, calm and premium.
- **Where Opportunity Takes Root** (Site of the Day, 28 Nov): a giant serif headline with photos.

The Society has no photos yet, so the design follows Polpharma. The owner approved a mockup of that direction and asked for four extra finishes, all described below.

Who the site serves and what it must never do are unchanged. See PRODUCT.md: members arrive from WhatsApp on phones, verifiers check the registration, and there is no fundraising.

## Goals

- A look and finish that could stand next to current Awwwards winners.
- One tap to WhatsApp from the first screen, on every width.
- Every registration fact is still on the home page, one tap or one short scroll from the top.
- Comfortable reading for older members: large body text and real contrast.

## Non-goals

- Photos. The two photo slots (`lib/photos.ts`) stay as they are and render nothing until real photos exist.
- New content, new pages, other languages, a dark-mode toggle, a CMS.

## Anti-goals

The redesign fails, even if it looks good, if any of these happen:

- It reads as a charity appeal or asks the public for money.
- It shows an invented number, quote, logo or photo.
- Motion makes anyone queasy, can't be turned off, or makes a cheap Android phone stutter.
- Any text fails contrast against the pixels actually behind it.
- It needs a server, or `npm run build` can't export it.

## Constraints

- Static export (`output: "export"`). No server features.
- No new dependency.
- The `motion` package sits uncommitted and unpinned in `package.json`. This design does not use it, and it is never committed (see Decisions).
- `public/assets/` is the vendored kit and is read-only. Override it in `app/globals.css`. `globals.css` loads before the kit, so every override must have a more specific selector than the kit's.
- Colours, fonts, sizes, radii and easing come only from tokens. Palette and fonts live in the `tokens` string in `app/layout.tsx`; spacing, type steps, radii and easing come from `public/assets/system.css`.
- Facts come only from `lib/site.ts`.
- Server Components by default. `"use client"` only where state, effects or browser APIs are needed, as low in the tree as possible.
- Files stay under 500 lines.
- No new code comments except a short note on a non-obvious why.

## Approaches

The owner handed over how it gets built. The approach below is the builder's call, not something the owner chose.

1. **CSS and inline SVG, no new dependency (chosen).**
   - The glass circles are one inline SVG component.
   - Ambient drift and the opening animation use CSS keyframes.
   - The scroll story uses CSS scroll-driven animations inside `@supports (animation-timeline: view())`, with a still fallback.
   - One small client component handles the pointer light.
   - This is light on phones, works with JavaScript off, and fits the static export.
2. **WebGL or shader glass (three.js or OGL): rejected.** It would give real refraction, but it needs a dependency, it is heavy on members' phones, and it needs a fallback anyway.
3. **The `motion` library: rejected.** It needs dependency approval and adds JavaScript for things CSS already does.

## Visual system

DESIGN.md is rewritten to this system before any UI code (see Build order).

### Colour

Add these to the `tokens` string in `app/layout.tsx`, mapped onto the kit's `--p-*` and `--p-inv-*` roles where a role fits:

| Token | Value | Use |
|---|---|---|
| abyss | `#021F1E` | top of the hero, bottom of the contact section, `themeColor` |
| deep | `#063C39` | dark section grounds |
| teal | `#0B5A55` | the logo teal: links and focus on light grounds, the middle of the gradients |
| mist | `#E6F0ED` | where the hero fade ends; tinted grounds |
| pale | `#F4F8F7` | the light page ground |
| ink | `#12211F` | text on light grounds |
| muted | `#4E5F5B` | field names and notes on light grounds |
| on-teal | `#D3E6E1` | secondary text on dark grounds |
| foil | `#E2B65C` | the Contact pill, the glow where the circles overlap, selection |
| seal gold | `#C8932E` | only inside the seal and the logo mark |
| fade | `#6FA79E` | one stop in the hero fade, between teal and mist |
| rim cyan | `#7EF0E0` | only in the circles' iridescent rim |
| rim rose | `#FF9FC4` | only in the circles' iridescent rim |
| rim gold | `#F3D68E` | only in the circles' iridescent rim and the overlap glow |

- Gold is never body text on white.
- The three rim colours make the rainbow edge on the glass circles in the approved mockup. They never appear as text, fills or anywhere else.
- Translucent colours use `color-mix(in oklab, var(--token) N%, transparent)`, never raw `rgba()`.

### Type

| Role | Face |
|---|---|
| Display, headlines, the About statement, panel titles | **Newsreader**, loaded with `next/font/google` and its `opsz` axis |
| Body, labels, buttons | Atkinson Hyperlegible Next (unchanged) |
| The phone number and the NGO Darpan ID only | Atkinson Hyperlegible Mono (unchanged) |

- **Hero headline:** about 92px at 1440 and 48px at 390. Weight about 350, line height about 0.98, slight negative tracking.
- **Upright only.** No italic words in headlines.
- **Below about 48px the serif goes to weight 400 or more**, so it stays readable for older eyes.
- **Body text** stays 18–19px.

### Shape and depth

- Use the kit's `data-radius="round"` and `data-buttons="pill"` on `<html>`. Buttons and nav items are pills.
- Turn off the trailing chevron that the kit's pill mode adds to primary buttons.
- **Glass panels:** frosted light panel, 1px light rim and a soft teal shadow. They hold the record, the aims and membership.
- **Use `backdrop-filter` only on small elements:** the header, the record panel and the hero's secondary button. Never on a full-screen layer over moving content.
- Gradients are allowed. Shadows are soft and teal-tinted, never grey.

## Home page, top to bottom

The one change in structure from today is that the registration facts move out of the hero into the panel directly below it.

1. **Header**
   - Starts transparent over the hero: the white logo mark and the name, nav pills (About, Work, Committee, Membership) and a gold **Contact** pill.
   - Once the page scrolls, it becomes a frosted dark-teal bar.
   - Below 1024px, the kit's phone menu opens from the kit's round menu button.
   - The name is always "A & A Welfare Society", never shortened. On very narrow phones (320px) it may wrap to two lines beside the mark.
   - The header's WhatsApp button is replaced by the Contact pill. WhatsApp stays in the hero and in the phone action bar.
   - Add "About" (`#about`) to `nav` in `lib/site.ts`.

2. **Hero**
   - Height is the viewport, with a cap.
   - The background fades abyss → deep → teal → mist.
   - Two large glass circles sit behind the text. They overlap like the two A's of the logo, and their overlap glows foil gold.
   - **h1:** "Serving our neighbourhood, together." Add it as `site.motto` in `lib/site.ts`; it is PRODUCT.md's voice line.
   - **Sub-line:** "A & A Welfare Society is a registered society of families in Tolichowki, Hyderabad, working on education, elder care and community welfare." It contains the name, so the name is in the first screen's text.
   - **Buttons:** "Send a WhatsApp message" (white pill) and "See our registration" (dark glass pill, jumps to `#record`).
   - A round scroll cue at the bottom links to `#about`.
   - On a 390px phone, both buttons must sit on the dark part of the fade, or carry their own dark backing (see Verification).

3. **About and the record** (`#about`; the panel is `#record`)
   - The ground fades mist → pale.
   - Left: the About statement (`site.about`) in the serif.
   - Right: an **"On the record"** glass panel with Registration, Act, NGO Darpan ID (mono), Works on and Funded by, plus a "Check on NGO Darpan" link. The seal sits on the panel's top corner, tilted.
   - On phones, the statement stacks above the panel.

4. **What we do** (`#work`)
   - Deep teal radial ground and a serif heading.
   - The note "Each aim comes from the Society's registered memorandum." (with a curly apostrophe).
   - Three glass panels, each with a small glass sphere, the aim's title in the serif and its text.

5. **Committee** (`#committee`)
   - Pale ground, serif heading and the filing note.
   - Six names in the serif with their roles in muted text, laid out in a calm grid with hairlines.
   - No cards, no avatars, no invented details.

6. **Membership** (`#membership`)
   - The same glass record panel: who can join, category, admission fee, subscription.

7. **How funds are used** (`#funds`)
   - The four memorandum clauses, quoted, at lead size with hairlines.
   - No numbering, because they are not a sequence.

8. **Contact** (the footer, `#contact`)
   - The ground runs from deep teal down to abyss.
   - The two glass circles return here (see Finishes).
   - "Talk to the Society" in the display serif.
   - Then the WhatsApp pill, Call (mono), Email, and Office with "Get directions".
   - Then the legal line and "All links".

9. **Phone action bar**
   - Keeps "Send a WhatsApp message" fixed below 640px, restyled as a pill.
   - Hides at the contact section, as it does today.

## The four finishes

All four go still under `prefers-reduced-motion: reduce`. All four degrade to a complete, readable page with JavaScript off or where a feature isn't supported. Motion uses transform and opacity only.

1. **Circles tell a story.**
   - In the hero, the circles drift slowly (about 18–22s, alternating).
   - The drift is built on the kit's loop (`data-m-loop`, handled by `loops()` in `public/assets/motion/motion.js`). It gets the kit's small pause button, pauses when off screen, and holds still below 640px, under reduced motion and with JavaScript off. Motion that plays by itself for more than 5 seconds needs a way to pause it (WCAG 2.2.2), and holding still on phones protects cheap Android phones.
   - The scroll-linked moves below need no pause button, because they only move while the visitor scrolls.
   - As the hero scrolls away, they move apart and fade.
   - At the contact section, a second pair slides together until it overlaps, and the gold overlap brightens: two families, one society.
   - Use scroll-driven CSS animations behind `@supports`. Without support, both pairs simply rest overlapped.
2. **Light follows the pointer.**
   - Only under `(hover: hover) and (pointer: fine)`.
   - A small client component writes the pointer position into two CSS custom properties on the hero, at most once per animation frame.
   - A highlight on the circles' rims and the overlap reads those properties.
   - No pointer, no JavaScript, or reduced motion: no light, and nothing else changes.
3. **Gentle opening.**
   - On load, the circles slide in to their resting overlap and the headline rises into place.
   - One second or less in total, once per page load.
   - Use the kit's `data-enter` hero entrance where it fits; otherwise CSS keyframes.
   - Content must never stay hidden if JavaScript fails.
4. **Grain and glow.**
   - A very fine static noise texture (SVG turbulence as a small background image) sits over the teal grounds at low opacity, under the text, with no pointer events.
   - A soft glow sits on the circles' overlap.
   - Never animated.

## /links and the 404 page

- These are phone-first and must stay fast, so they get the same system in its lightest form:
  - a short abyss-to-teal band with a small overlapped pair of circles,
  - the seal and the name in the serif,
  - the 56px call pill and link rows on pale with hairlines.
- No scroll animation and almost no blur.
- The 404 page follows the same pattern with "Page not found" and "Back to home".

## Share image

`public/share.jpg` is a capture of the old hero. Replace it with a 1200 × 630 capture of the new hero.

## Decisions for the owner to see

1. **The registration facts leave the hero.** They now sit in the "On the record" panel straight after it, and "See our registration" jumps there. This drops the old DESIGN.md rule that every registration fact is above the fold on a 390px phone.
2. **New headline.** It is "Serving our neighbourhood, together.", taken from PRODUCT.md's voice line. The Society should confirm it's happy to lead with it.
3. **Navigation changes.** The nav gains "About". The header's WhatsApp button becomes a gold "Contact" pill; WhatsApp stays in the hero and the phone bar.
4. **`motion` package.** `motion@^14.14.0` in `package.json` is not used by this design. It stays out of every commit. Ask the owner before reverting it.
5. **Branch.** Work continues on `feature/award-homepage-redesign-muqeet`. Its draft PR is unreviewed, and squash-merge will flatten the history. The PR will go well past 400 changed lines; its description says why (a full visual redesign).

## Calls made after the design review

A reviewer read this document cold. These three answers are the builder's calls, not the owner's:

1. **The drift gets a pause button and holds still on phones.** See finish 1. This is an accessibility floor (WCAG 2.2.2), and the vendored kit already provides it.
2. **The rainbow rims stay.** They were in the approved mockup, so they get their own tokens, limited to the circles.
3. **The brand name is never shortened in the phone header.** The mockup showed "A & A Welfare"; the build shows the full name and lets it wrap at 320px.

## Build order

1. Rewrite DESIGN.md for this system with the `impeccable` skill, as its own `docs:` commit.
2. Tokens, fonts and the kit attributes in `app/layout.tsx`.
3. The glass circles component and the hero.
4. The remaining home sections, header, footer and phone bar.
5. The four finishes.
6. `/links` and the 404 page.
7. The share image.

Each step is its own commit and must build.

## Verification

The work is done only when all of these are checked and reported with real output.

- **Checks pass:** `npm run lint` and `npm run build`.
- **Pages viewed:** `/`, `/links/` and the 404 at 1440px and 390px, with screenshots saved in `shots/`.
- **Contrast** measured against the actual pixels behind each text. This includes the hero buttons over the fade at 390.
- **Keyboard focus** is visible on both dark and light grounds.
- **Reduced motion and JavaScript off:** the full page is readable and nothing stays hidden.
- **No sideways scroll** at 320, 390, 1440 and 1920.
- **Motion is smooth** on a throttled mid-range phone profile, with no long tasks from the pointer light.

## Left to the builder

- Exact spacing and type steps, within the token scale.
- Layouts for Committee, Funds and `/links` within this system.
- Grain opacity, glow strength, timing curves and the header's scrolled state.
- How the circles component is split into files.
