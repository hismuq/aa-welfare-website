# Calm teal redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the home page, `/links` and the 404 page into the approved calm teal design (deep teal fade, two glass circles, Newsreader headlines), with its four finishes.

**Architecture:**
- A server-rendered inline SVG component (`GlassOrbs`) draws the circles. CSS draws everything else: the fade, the glass panels, the grain, the drift, the opening and the scroll story. The scroll story uses scroll-driven animations behind `@supports`.
- One tiny client component (`PointerLight`) writes pointer coordinates into CSS custom properties.
- The vendored kit (`public/assets/`) stays untouched. Its loop and pause machinery (`data-m-loop`, `loops()` in `motion/motion.js`) runs the drift, and its `nav`, `actionbar` and `ground-inverse` are reused.

**Tech Stack:** Next.js 16 App Router (static export), React 19, TypeScript strict, plain CSS, `next/font/google`.

**Spec:** `docs/superpowers/specs/2026-11-30-calm-teal-redesign-design.md`

**Superseded in part:** after Task 5 the owner removed the Committee and Membership sections, the office address and the phone number. Skip any step below that builds or checks them; `/links` leads with the WhatsApp button.

## Global Constraints

- **No new dependency.** `motion@^14.14.0` in `package.json` and `package-lock.json` is the owner's uncommitted change. Never stage those two files.
- **Never edit `public/assets/`.** `app/*.css` loads before the kit, so every override must have a more specific selector than the kit rule it beats (for example `:root .nav.nav--glass` beats `.nav`).
- **Tokens only.** Colours, fonts and radii come from the `tokens` string in `app/layout.tsx` or the kit's `system.css`. Translucency is `color-mix(in oklab, var(--x) N%, transparent)`. No raw `rgba()` or hex in component CSS, except inside SVG gradient stops in `GlassOrbs`, which read `var(--…)` through `stop-color` in CSS.
- **Facts come only from `lib/site.ts`.** New copy goes there too:
  - `site.motto = "Serving our neighbourhood, together."`
  - `site.intro = "A & A Welfare Society is a registered society of families in Tolichowki, Hyderabad, working on education, elder care and community welfare."`
- **Headings are upright.** No `font-style: italic` anywhere in headings.
- **Serif weight floor.** Newsreader runs at weight 350 only at 48px and up, and at 400 or more below that.
- **Motion runs on transform and opacity only.** Every animation is off under `prefers-reduced-motion: reduce`, and nothing stays hidden with JavaScript off.
- **`backdrop-filter` goes on three things only:** the scrolled header, the "On the record" panel and the hero's "See our registration" pill.
- **Phone and laptop guards:**
  - Every tap target is at least 48px tall.
  - No sideways scroll at 320, 390, 1440 or 1920.
  - Files stay under 500 lines.
  - No new code comments except a one-line non-obvious why.
- **Git:**
  - Conventional Commits with these scopes: `home`, `links`, `layout`, `content`, `seo`.
  - No `Co-Authored-By` lines.
  - Stage files by name after `git status`.
  - Never stage `.superpowers/`, `.hallmark/`, `shots/`, `out/`, `AGENTS.md` or `CLAUDE.md`.

## How every task is checked

There is no test runner, and CLAUDE.md forbids adding one. Each task's test is a set of browser assertions run with gstack's headless browser against the dev server:

```bash
npm run dev -- -p 3456          # run in the background once per session
B="$HOME/.claude/skills/gstack/browse/dist/browse"
$B viewport 1440x900 && $B goto http://localhost:3456/ && $B js "<assertion expression returning a string>"
```

- Each assertion expression returns `"PASS"` or `"FAIL: <reason>"`.
- "Run to see it fail" means: run the assertion before the change and see `FAIL`.
- Every task also ends with `npm run lint` (expect no output and exit 0) and `npm run build` (expect `Export successful` or the route table with no errors).
- Screenshots go in `shots/calm-teal/`.

## Review Focus

1. **Hero text over the light end of the fade at 390px.**
   - The fade must stay dark behind the copy.
   - **Assertion (Task 3):** the bottom of `.hero__actions` sits above 64% of `.hero` height at 390×844 and 1440×900.
   - The secondary pill carries its own background, `color-mix(abyss 72%)`, so its white text is at least 4.5:1 whatever is behind it.
2. **JavaScript off.**
   - Drift, pointer light and the kit's pause button don't exist, and the rest of the page is complete and still.
   - **Assertion (Task 6):** load with JavaScript disabled, then check that no element computes `opacity: 0` inside `main` and that `.hero h1` is visible.
3. **Reduced motion.**
   - No animation runs, and the circles rest overlapped.
   - **Assertion (Task 6):** `matchMedia('(prefers-reduced-motion: reduce)')` is emulated, and `document.getAnimations().filter(a => a.playState === 'running').length === 0`.
4. **Very narrow phones (320px).**
   - The full name "A & A Welfare Society" wraps, never truncates, and the page never scrolls sideways.
   - **Assertion (Task 5):** `document.documentElement.scrollWidth <= innerWidth` and `.nav__logo` text equals `site.name`.
5. **Keyboard users on dark grounds.**
   - Focus rings are visible on the hero, the aims and the contact section.
   - **Assertion (Task 5):** tab to the hero's WhatsApp pill and the contact WhatsApp pill. Each one's computed `outline-color` must be the light action colour on dark grounds and teal on light grounds.

---

### Task 1: Commit the spec and plan, and rewrite DESIGN.md

**Files:**
- Add: `docs/superpowers/specs/2026-11-30-calm-teal-redesign-design.md`
- Add: `docs/superpowers/plans/2026-11-30-calm-teal-redesign.md`
- Rewrite: `DESIGN.md`

**Interfaces:**
- Produces: the DESIGN.md token names that later tasks use as CSS variables: `--abyss`, `--deep`, `--teal`, `--mist`, `--pale`, `--on-teal`, `--foil`, `--fade`, `--rim-cyan`, `--rim-rose`, `--rim-gold`, `--font-serif`.

- [ ] **Step 1:** Commit the spec and plan.
  ```bash
  git add docs/superpowers/specs/2026-11-30-calm-teal-redesign-design.md docs/superpowers/plans/2026-11-30-calm-teal-redesign.md
  git commit -m "docs: add calm teal redesign spec and plan"
  ```
- [ ] **Step 2:** Invoke the `impeccable` skill to rewrite `DESIGN.md` for the system in the spec (§ Visual system, § Home page, § The four finishes).
  - New north star: "Two circles, one society".
  - Keep the frontmatter schema DESIGN.md uses today: colors, typography, rounded, spacing, components.
  - Record the dropped rules: registration facts above the fold, and no gradients, glass, shadows, cards or scroll motion.
  - Record the three review calls from the spec.
- [ ] **Step 3:** Check the frontmatter.
  - Run: `grep -c "abyss\|Newsreader" DESIGN.md`
  - Expected: a count of 2 or more.
- [ ] **Step 4:** Commit: `git add DESIGN.md && git commit -m "docs: rewrite design system for the calm teal redesign"`

### Task 2: Foundation: tokens, serif, kit shape, content

**Files:**
- Modify: `app/layout.tsx` (the font loaders, the `tokens` string, the `viewport` and `<html>` attributes, the CSS imports)
- Modify: `lib/site.ts` (`site.motto`, `site.intro`, `nav`)
- Create: `app/glass.css` and `app/links.css` (empty except for one rule each, so the imports resolve)

**Interfaces:**
- Produces:
  - CSS variables on `:root`: `--abyss`, `--deep`, `--teal`, `--mist`, `--pale`, `--on-teal`, `--foil`, `--fade`, `--rim-cyan`, `--rim-rose`, `--rim-gold`, `--font-serif`.
  - Kit roles remapped:
    - `--p-bg: var(--pale)`
    - `--p-surface: var(--mist)`
    - `--p-inv-bg: var(--deep)`
    - `--p-inv-surface: var(--abyss)`
    - `--p-inv-accent: var(--foil)`
    - `--p-inv-action: #fbfcfb` (white pill), with `--p-inv-action-ink: var(--teal)`
    - the existing `--p-ink`, `--p-muted`, `--p-accent` and `--p-action` values stay
  - `site.motto: string`, `site.intro: string`.
  - `nav`: About (`#about`), Work, Committee, Membership. Contact leaves `nav` and becomes the header pill in Task 5.

- [ ] **Step 1: Failing assertion.** At 1440, `getComputedStyle(document.documentElement).getPropertyValue('--abyss').trim() === '#021f1e' && document.documentElement.dataset.buttons === 'pill' && document.documentElement.dataset.radius === 'round'`. Run it and expect `FAIL`.
- [ ] **Step 2:** In `app/layout.tsx`:
  - Add `Newsreader({ subsets: ["latin"], axes: ["opsz"], variable: "--face-serif", display: "swap", style: ["normal"] })` from `next/font/google`.
  - Add the tokens above, plus `--font-serif: var(--face-serif), Georgia, serif;`.
  - Set `--font-display: var(--font-serif); --display-weight: 350;`.
  - Set `<html data-radius="round" data-buttons="pill">`, keeping `data-type`.
  - Set `viewport.themeColor` to `"#021f1e"`.
  - Import `./glass.css` and `./links.css` after `./globals.css`.
- [ ] **Step 3:** In `lib/site.ts`, add `motto` and `intro` with the exact strings from Global Constraints, and update `nav`.
- [ ] **Step 4:** Run the assertion and expect `PASS`. Then run `npm run lint` and `npm run build`, and expect both to succeed.
- [ ] **Step 5:** Commit: `git add app/layout.tsx app/glass.css app/links.css lib/site.ts && git commit -m "feat(layout): add calm teal tokens, serif and pill shapes"`

### Task 3: Glass circles and the hero (with drift and the opening)

**Files:**
- Create: `components/GlassOrbs.tsx`
- Create: `components/Hero.tsx`
- Modify: `app/page.tsx` (replace the `reg--hero` section with `<Hero />`)
- Modify: `app/glass.css` (circles, fade, drift, opening)
- Modify: `app/globals.css` (delete the hero and seal register rules that are now dead)

**Interfaces:**
- Produces: `GlassOrbs({ variant }: { variant: "hero" | "contact" | "mini" }): JSX.Element`.
- The output is one `<svg class="orbs orbs--{variant}" aria-hidden="true" viewBox="0 0 1200 780" preserveAspectRatio="xMidYMid slice">`.
- The SVG holds two groups, `.orb.orb--a` and `.orb.orb--b`. Each one contains `<g data-m-loop>`, which contains a `<g class="orb__drift">` with the circle fill, the rim and the iridescent arc.
- A `.orbs__lens` group sits on `.orb--b`, clipped to circle A's resting position.
- All gradient and clip ids are prefixed with `variant`, so two variants can share a page.
- The geometry comes from the approved mockup:
  - Circle A: cx 600, cy 250, r 430.
  - Circle B: cx 600, cy 930, r 390.
  - The rim and lens gradient stops read `var(--rim-cyan)`, `var(--rim-rose)`, `var(--rim-gold)` and `var(--foil)` through CSS `stop-color`.

**Copy:**
- `h1` = `site.motto`.
- `p.hero__lead` = `site.intro`.
- The buttons:
  - `<a class="btn btn--primary" href={site.contact.whatsappHref}>{site.mainAction}</a>`
  - `<a class="btn btn--glass" href="#record">See our registration</a>`
- A scroll cue, `<a class="hero__cue" href="#about" aria-label="Scroll to About us">`.

**Decisions:**
- The hero is `<section class="hero ground-inverse" data-ui-pause-host>` and holds `<GlassOrbs variant="hero" />`.
- The `min-height` is `min(100svh, 900px)`.
- The fade runs `linear-gradient(180deg, var(--abyss) 0%, var(--deep) 34%, var(--teal) 64%, var(--fade) 84%, var(--mist) 100%)`.
- **Drift:**
  - The animation sits on `.orb__drift`, inside `[data-m-loop]`. `.orb--a` runs 18s and `.orb--b` 22s, both `alternate`.
  - It is gated on `.hero:has(> .loop-pause)`. The kit adds that button only when JavaScript runs, the width is 640px or more and reduced motion is off, so in every other case the drift doesn't exist.
- **Opening:**
  - CSS keyframes, with no JavaScript and no `html.m-enter`.
  - `.orb--a` and `.orb--b` start 120px apart (translateY −/+) at opacity 0.
  - `h1`, `.hero__lead` and `.hero__actions` rise 16px from opacity 0.
  - Every element is done by 1000ms, with `cubic-bezier(.22,1,.36,1)` and `both`.
  - All of it sits inside `@media (prefers-reduced-motion: no-preference)`.
  - The opening lives on `.orb`, the drift on `.orb__drift`, and the scroll story (Task 6) on `.orbs`. They never share an element.
- **"See our registration" pill (`.btn--glass`):** background `color-mix(in oklab, var(--abyss) 72%, transparent)`, a 1px border at `color-mix(… #fff 40% …)` via `--p-inv-ink`, and `backdrop-filter: blur(8px)`.
- **Kit pill chevron:** remove it with `:root[data-buttons="pill"] .btn--primary::after { content: none; }`.

- [ ] **Step 1: Failing assertions** at 390×844 and 1440×900.
  ```js
  (() => { const h = document.querySelector('.hero'), a = document.querySelector('.hero__actions');
    if (!h || !a) return 'FAIL: no hero';
    if (h.querySelector('h1').textContent !== 'Serving our neighbourhood, together.') return 'FAIL: motto';
    const r = (a.getBoundingClientRect().bottom - h.getBoundingClientRect().top) / h.offsetHeight;
    if (r > 0.64) return 'FAIL: actions at ' + r.toFixed(2) + ' of hero';
    if (getComputedStyle(h.querySelector('h1')).fontFamily.indexOf('Newsreader') < 0) return 'FAIL: font';
    return 'PASS'; })()
  ```
- [ ] **Step 2:** Implement `GlassOrbs`, `Hero` and the CSS as decided.
- [ ] **Step 3:** Run the assertions at both sizes and expect `PASS`. Then check that after 3s at 1440, `document.querySelector('.hero > .loop-pause')` exists and `document.querySelector('.orb__drift').getAnimations().length > 0`. At 390, check that `.hero > .loop-pause` is absent.
- [ ] **Step 4:** Take screenshots at 1440 and 390 into `shots/calm-teal/` and compare them with the approved mockup. Expect the same composition and an upright headline.
- [ ] **Step 5:** Run `npm run lint` and `npm run build`. Commit: `git add components/GlassOrbs.tsx components/Hero.tsx app/page.tsx app/glass.css app/globals.css && git commit -m "feat(home): add glass circle hero with drift and opening"`

### Task 4: Content sections: record, aims, committee, membership, funds

**Files:**
- Create: `components/RecordPanel.tsx`
- Modify: `components/RegisterSection.tsx`. Keep the name and add a `ground?: "light" | "deep"` prop; `"deep"` adds `ground-inverse section--deep`.
- Modify: `app/page.tsx`, `app/globals.css`, `app/glass.css`

**Interfaces:**
- Consumes: `RegisterRow({ label, children })`, unchanged.
- Produces: `RecordPanel({ id, title, seal, children }: { id?: string; title: string; seal?: boolean; children: React.ReactNode }): JSX.Element`.
  - It renders `<div class="glass-panel" id={id}>`.
  - Then `<h3 class="glass-panel__title">{title}</h3>`.
  - Then the optional `<img class="glass-panel__seal" src="/seal.svg" alt={"Seal of " + site.name}>`.
  - Then `<dl class="entries">{children}</dl>`.

**Section layout:**

| Section | id | Ground | Content |
|---|---|---|---|
| About | `about` | light, mist → pale fade | Left: `.statement` (Newsreader, `site.about`). Right: `RecordPanel id="record" title="On the record" seal` with five rows (Registration, Act, NGO Darpan ID in `.id`, Works on, Funded by), then a `btn--secondary` "Check on NGO Darpan" link to `site.darpanHref` (new tab). |
| What we do | `work` | deep | Note "Each aim comes from the Society’s registered memorandum." (curly ’). Three `.aim` glass panels, each with a 44px `.aim__orb` (CSS radial gradient), an `h3` in the serif at weight 400 and the text. The work photo slot stays. |
| Committee | `committee` | light | Note: the current filing note, with ’. `.signatories` grid of the names in the serif at weight 400 and 26px, roles in `--muted`, 1px `--line` rules, 2 columns from 640px and 3 from 1024px. The committee photo slot stays. |
| Membership | `membership` | light, `--mist` ground | `RecordPanel title="Joining the Society"` with the four rows. |
| How funds are used | `funds` | light | Note "Quoted from the Society’s memorandum." `.clauses` at lead size with `--line` rules and no numbers. |

- The glass panel on light grounds:
  - background `color-mix(in oklab, var(--pale) 62%, transparent)`
  - 1px border `color-mix(in oklab, #fff 90%, transparent)` via `--p-inv-ink`
  - radius `var(--r-lg)`
  - shadow `0 24px 60px -24px color-mix(in oklab, var(--deep) 35%, transparent)`
  - `backdrop-filter: blur(16px)` on the "On the record" panel only
- On deep grounds, `.aim` uses `linear-gradient(160deg, color-mix(#fff 12%), color-mix(#fff 3%))` through `--p-inv-ink` and a 1px `color-mix(--p-inv-ink 16%)` border.

- [ ] **Step 1: Failing assertion.**
  ```js
  ['about','record','work','committee','membership','funds'].every(id => document.getElementById(id)) && document.querySelectorAll('#record dt').length === 5 && document.querySelectorAll('.aim').length === 3 && document.querySelectorAll('.signatories li').length === 6 ? 'PASS' : 'FAIL'
  ```
- [ ] **Step 2:** Implement as above. Delete the register-only CSS that is now dead: `.leaf`, the margin line, `.reg__field`, the old `.record` and `.ledger` rules.
- [ ] **Step 3:** Run the assertion and expect `PASS`. Check that `globals.css` and `glass.css` are each under 500 lines with `wc -l app/*.css`.
- [ ] **Step 4:** Take screenshots at 1440 and 390. Check by eye that the panel sits right of the statement at 1440 and below it at 390, and that the seal is fully visible.
- [ ] **Step 5:** Run lint and build. Commit: `git commit -m "feat(home): restyle sections as glass record panels on teal"`, staging the touched files by name.

### Task 5: Header, contact footer and phone bar

**Files:**
- Modify: `components/Header.tsx`, `components/Footer.tsx`, `app/page.tsx` (the action bar markup is unchanged), `app/globals.css`

**Decisions:**
- **Header:**
  - `<header class="nav nav--tone nav--glass">` with `LogoMark variant="white"` and the full `site.name`.
  - `nav` links as pills.
  - `.nav__actions` holds `<a class="btn btn--contact" href="#contact">Contact</a>`: foil background, abyss text, pill. It replaces the WhatsApp button.
  - Override the kit with `:root .nav.nav--glass`: transparent background, no border.
  - Scrolled state, inside `@supports (animation-timeline: scroll())`: the keyframe `nav-solid` animates `background-color` to `color-mix(in oklab, var(--abyss) 78%, transparent)` and adds `backdrop-filter: blur(12px)`, with `animation-timeline: scroll(root)` and `animation-range: 0 120px`.
  - Without that support, the header starts in the solid state.
  - At 320px the logo text may wrap: `white-space: normal`, max two lines, never `text-overflow`.
- **Footer (`#contact`):**
  - `<footer class="contact ground-inverse">` with `<GlassOrbs variant="contact" />` behind it.
  - The ground fades from `var(--deep)` to `var(--abyss)`.
  - `h2.contact__title` "Talk to the Society" in the display serif.
  - Then the existing `RegisterRow` rows (WhatsApp as `btn--primary`, which renders as the white pill on inverse, Call `.id`, Email, Office with "Get directions"), then the legal line and "All links".
  - Delete the old `.cover` rules.
- **Phone action bar:** unchanged markup. Restyle the bar background to `color-mix(in oklab, var(--abyss) 85%, transparent)`, with a pill button.

- [ ] **Step 1: Failing assertions.**
  - At 1440: `document.querySelector('.nav .btn--contact')?.getAttribute('href') === '#contact' && !document.querySelector('.nav a[href*="wa.me"]')`
  - At 320×700: `document.documentElement.scrollWidth <= innerWidth && document.querySelector('.nav__logo').textContent.trim() === 'A & A Welfare Society'`
  - Focus check:
    ```js
    (() => { const a = document.querySelector('.hero .btn--primary'); a.focus(); const o = getComputedStyle(a).outlineColor; const c = document.querySelector('#contact .btn--primary'); c.focus(); const p = getComputedStyle(c).outlineColor; return o !== 'rgba(0, 0, 0, 0)' && p !== 'rgba(0, 0, 0, 0)' ? 'PASS' : 'FAIL ' + o + ' ' + p; })()
    ```
- [ ] **Step 2:** Implement as decided.
- [ ] **Step 3:** Run all three assertions and expect `PASS`. At 390, scroll past the hero and check that `nav.actionbar` has `data-bar="shown"`. At `#contact`, check that it has `data-bar="hidden"`.
- [ ] **Step 4:** Take screenshots at 1440 and 390: the header at the top, the header scrolled, and the contact section.
- [ ] **Step 5:** Run lint and build. Commit: `git commit -m "feat(layout): restyle header, contact and phone bar for calm teal"`

### Task 6: Finishes: scroll story, pointer light, grain and glow

**Files:**
- Create: `components/PointerLight.tsx`
- Modify: `components/Hero.tsx` (render `<PointerLight />` inside the hero), `components/GlassOrbs.tsx` (the glint), `app/glass.css`

**Interfaces:**
- Produces: `PointerLight(): null` with `"use client"`.
  - A `useEffect` finds its host with a ref on a `<span hidden>`: it renders `<span hidden ref={r} />` and uses `r.current.parentElement`.
  - It works only when `matchMedia('(hover: hover) and (pointer: fine)')` matches and `(prefers-reduced-motion: reduce)` does not.
  - On `pointermove`, at most once per `requestAnimationFrame`, it sets `--px` and `--py` on the host as unitless 0–1 values relative to the host's box.
  - On `pointerleave`, it removes them.
  - It removes its listeners on unmount.
- In `GlassOrbs`:
  - Add `<g class="orbs__glint" mask="url(#{variant}-rims)">` holding one `<circle r="180" fill="url(#{variant}-glint)">`. Its transform is `translate(calc(var(--px, .5) * 1200px), calc(var(--py, .3) * 780px))`, set in CSS.
  - The `{variant}-rims` mask is both circles stroked white at 28 units with no fill.
  - The glint's opacity is 0 unless `.hero[style*="--px"]`.

**Decisions:**
- **Scroll story:**
  - Inside `@supports (animation-timeline: scroll())` and `@media (prefers-reduced-motion: no-preference)`.
  - Hero: `.orbs--hero` runs `orbs-part` with `animation-timeline: scroll(root)` and `animation-range: 0 100svh`. `.orb--a` moves to translate(−180px, −120px) and `.orb--b` to translate(180px, 140px), and the whole thing fades to 0.4.
  - Contact: `.orbs--contact` runs `orbs-meet` with `animation-timeline: view()` and `animation-range: entry 10% cover 45%`. It runs from apart (the same offsets) to rest.
  - `.orbs__lens` opacity: on the hero, 1 → 0 over the first 30% of the range; on contact, 0 → 1 over the last 30%. The lens fades instead of tracking, because its clip path stays at the resting position.
- **Grain:**
  - A `--grain` custom property holds a data-URI SVG: `feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"`, 160×160.
  - It is painted by `.hero::after`, `.section--deep::after` and `.contact::after` with `background: var(--grain)`, `opacity: .07`, `mix-blend-mode: overlay`, `pointer-events: none` and `z-index: 0`. The content sits at `z-index: 1`.
  - Never animated.
- **Glow:** the lens group gets the `feGaussianBlur stdDeviation="18"` filter, as in the mockup.

- [ ] **Step 1: Failing assertions.**
  - At 1440 after scrolling to `#contact`: `CSS.supports('animation-timeline: scroll()') ? (document.querySelector('.orbs--contact').getAnimations().length > 0 ? 'PASS' : 'FAIL') : 'SKIP'`
  - At 1440, move the pointer to the middle of the hero with `$B hover` on the hero's `h1`, then check `document.querySelector('.hero').style.getPropertyValue('--px') !== '' ? 'PASS' : 'FAIL'`
- [ ] **Step 2:** Implement as decided.
- [ ] **Step 3:** Run both assertions and expect `PASS`.
- [ ] **Step 4: Reduced motion.**
  - Emulate it (`$B` has `emulate media`; see `command-list.md`), reload, and check `document.getAnimations().filter(a => a.playState === 'running').length === 0 ? 'PASS' : 'FAIL'`.
  - Then check that `.hero` has no `--px` after a hover.
- [ ] **Step 5: JavaScript off.**
  - Load with JavaScript disabled (`$B` `javascript off`, or the closest equivalent in `command-list.md`), then check `[...document.querySelectorAll('main *')].some(e => getComputedStyle(e).opacity === '0') ? 'FAIL' : 'PASS'`.
  - If the browser can't disable JavaScript, build, serve `out/` with `python -m http.server 3457 --directory out`, and check the raw HTML: `curl -s localhost:3457/ | grep -c "Serving our neighbourhood"` must be 1 or more. Check by reading the CSS that every opening animation uses `both` on a real `@keyframes` rule (a CSS animation runs without JavaScript).
- [ ] **Step 6:** Run lint and build. Commit: `git commit -m "feat(home): add scroll story, pointer light, grain and glow"`

### Task 7: /links and the 404 page

**Files:**
- Modify: `app/links/page.tsx`, `app/not-found.tsx`, `app/links.css`, `app/globals.css` (move the old `.links-*` rules out of it)

**Decisions:**
- `.links-page` gets a 220px band at the top that fades `var(--abyss)` → `var(--teal)`, with `<GlassOrbs variant="mini" />` in it.
  - `mini` uses the same geometry scaled by `viewBox`.
  - No drift loop, no scroll story, no `backdrop-filter`.
- `.links-head`:
  - The seal at 104px, tilted −8°, on a white disc so it reads on the band.
  - `h1` `site.name` in the serif at weight 400.
  - The tagline in `--on-teal`, placed inside the band.
- **Body (on pale):**
  - the 56px call pill (`btn--primary`, teal)
  - link rows at a 60px minimum height with `--line` rules and teal icons
  - the members' note on `--mist`, radius `var(--r-md)`
  - the legal line
- **404:** the same band and head, "Page not found", the line "The page you were looking for isn’t here.", and `btn--primary` "Back to home".
- Delete the `stamp` keyframes and the margin-line rules.

- [ ] **Step 1: Failing assertion** at 390 on `/links/`: `document.querySelector('.links-page .orbs--mini') && getComputedStyle(document.querySelector('.links-head h1')).fontFamily.includes('Newsreader') ? 'PASS' : 'FAIL'`
- [ ] **Step 2:** Implement as decided.
- [ ] **Step 3:** Run the assertion on `/links/` and on `/no-such-page/` (with `h1` text `Page not found`) and expect `PASS`. At 320, check `scrollWidth <= innerWidth`.
- [ ] **Step 4:** Take screenshots of `/links/` and the 404 page at 390 and 1440.
- [ ] **Step 5:** Run lint and build. Commit: `git commit -m "feat(links): restyle links and 404 pages for calm teal"`

### Task 8: Share image and README

**Files:**
- Replace: `public/share.jpg`
- Modify: `README.md` (only if the share image's description no longer fits)

- [ ] **Step 1: Capture the hero.**
  - Set `$B viewport 1200x630`, then `$B goto http://localhost:3456/`.
  - Wait for the opening to finish (1.5s).
  - Run `$B screenshot --viewport --base64`.
- [ ] **Step 2: Convert to JPEG.**
  - In the page, convert the PNG data URL with `$B js`: load it into an `Image`, draw it to a 1200×630 canvas, and return `canvas.toDataURL('image/jpeg', 0.86)`.
  - Write the base64 part to `public/share.jpg` with `base64 -d`.
- [ ] **Step 3: Check the file.**
  - Run: `file public/share.jpg`
  - Expected: `JPEG image data … 1200x630`.
  - Read the file to see it, and check that the hero's text is legible.
- [ ] **Step 4:** Commit: `git add public/share.jpg && git commit -m "feat(seo): replace share image with the calm teal hero"`

### Task 9: Final verification and PR text

- [ ] **Step 1:** Run `npm run lint` and `npm run build`, and record the real output.
- [ ] **Step 2:** Serve the export with `python -m http.server 3457 --directory out`. Re-run every assertion from Tasks 3–7 against `http://localhost:3457`, at 320, 390, 1440 and 1920 where each task says.
- [ ] **Step 3:** Take final screenshots of `/`, `/links/` and the 404 at 1440 and 390, full page, into `shots/calm-teal/final/`, and read every one.
- [ ] **Step 4:** Run `git diff origin/main...HEAD --stat`, review the diff and remove anything the spec didn't need.
- [ ] **Step 5:** Write the PR description, using CLAUDE.md's template, for the owner to paste. There is no `gh` on this machine.
  - **Ticket:** none (the owner's choice).
  - **Type:** Feature.
  - Explain why the diff goes past 400 lines: a full visual redesign.
  - **Risk:** older browsers fall back to still circles.
  - **Temporary fixes:** none.
