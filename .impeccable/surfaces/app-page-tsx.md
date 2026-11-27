---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/links/page.tsx","app/not-found.tsx"]
---

Scope: the home page (`/`), Read mode. Related: `/links` (Operate) and the 404 inherit the world.

Audience and job: members arriving from WhatsApp find contact details in seconds; officials and banks find every registration fact without asking. Primary action: "Send a WhatsApp message". Proof: registration number, Act, NGO Darpan ID, governing body, the memorandum's principles, the seal. Constraints: static export, facts only from `lib/site.ts`, no fundraising wording, no stock photos, kit in `public/assets/` untouched.

Memorable moment: the Society's real seal pressing down once onto the register entry in the hero.

Voice: state facts the way the register would (name, number, date, place) with no adjectives about ourselves; running text speaks as neighbours ("we", "our neighbourhood"); never ask for money or use appeal words. Sample headlines: "The governing body, as filed with NGO Darpan"; "Who can join, and what it costs".

Unresolved: GitHub issue number (user will supply before commit); real photographs for the two slots; whether the ₹100 subscription is yearly (not stated, so not shown).

## Direction contract

THESIS: The home page is the Society's register entry: every fact under a named field in a ruled margin, stamped once with the Society's own seal. It refuses the category default for welfare sites: an emotional photo hero, a mission slogan, impact numbers and a donate button.

OWN-WORLD: A white register leaf (#FBFCFB) ruled in the Society's teal (#0B5A55): a 2px margin line, hairline rules, square 2px buttons, no shadows or cards. Ink #12211F. Seal gold #C8932E lives only in the seal and mark; the page closes on a full-bleed teal cover with foil-gold (#E2B65C) display type. Atkinson Hyperlegible Next throughout, Atkinson Hyperlegible Mono for identifiers only.

STORY: A member sees the name, registration and the WhatsApp button at once and taps it. A verifier reads registration, Act, Darpan ID, governing body, principles and address as entries, checks Darpan, and leaves without asking anyone. Nobody is asked for money.

FIRST VIEWPORT: Header: mark and name left, anchors, WhatsApp button right. Below: a 3/9 split with the teal margin line; margin labels at 15px; entries right: the name at display size (104px desktop, 48px phone), then Registered, NGO Darpan ID, Works on, Funded by. The seal (300px desktop, 120px phone) stamps beside the registration entries at -8°. "Send a WhatsApp message" and "Check on NGO Darpan" sit under the entries. On a 390px phone every registration fact and the button are above the fold.

FORM: Ledger margin system (register entry). seed: none (pinned) "Typed and stamped (Recommended): The page reads like the Society's register entry: field names in a left margin, facts set as entries, and the real seal stamping onto the registration block once. Type is Atkinson Hyperlegible (made for low-vision readers, includes ₹) on white, with the logo's teal and gold. The proof and contact details become the design."

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
