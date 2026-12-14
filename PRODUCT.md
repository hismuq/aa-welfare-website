# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Existing members and their families.** People already involved with the Society. They usually arrive from WhatsApp, Instagram or a visiting card (often on the `/links` page, on a phone) and want to reach the Society on WhatsApp or by email, or to check something about the Society quickly.
- **People checking legitimacy.** Officials, banks, partner organisations or anyone verifying that the Society is real and properly registered: the registration number, the Act and the NGO Darpan ID. They check the governing body and the registered address on NGO Darpan, which the site links to.

Prospective members and locals seeking help are secondary audiences and were not confirmed as primary ones.

## Product Purpose

The official website of A & A Welfare Society, a registered society in Tolichowki, Hyderabad, working on education and literacy, elder care, and community welfare. It exists to show who the Society is and that it is accountable, and to make it easy to reach. Success means a member finds contact details in seconds, and a verifier finds every registration fact without having to ask.

## Positioning

- **Funded only by its members.** The Society accepts contributions only from members and their families. It does no public fundraising, so it answers to its own neighbours.
- **Family-run and voluntary.** It is run by connected families, and office bearers are not paid from Society funds.

## Operating Context

- A static site with no server, database or forms. Contact happens by WhatsApp or email.
- `/links` is the phone-first entry point shared on WhatsApp, Instagram and visiting cards.
- All content lives in `lib/site.ts`, which non-developers edit before each rebuild.

## Capabilities and Constraints

- Next.js App Router with static export (`out/`). It can be hosted anywhere static.
- **No public donation button, payment details or fundraising calls to action**, under the contributions policy above.
- Not FCRA registered, so it cannot accept foreign contributions.
- **No committee, membership details, office address or phone number on the site**, by the owner's decision. Verifiers find the governing body and the registered address on NGO Darpan.
- The site is served on GitHub Pages at the domain in `site.url` (also set in `public/CNAME`). Change it in both places; canonical URLs, the sitemap and structured data all follow it.
- English only (`lang="en"`). No other languages have been decided.

## Brand Commitments

- Name: "A & A Welfare Society". Registered name: "A AND A WELFARE SOCIETY".
- Logo files exist in `public/` (mark, white mark, wordmark, seal).
- The Society's stated principles (no profit motive, unpaid office bearers, funds used only for the Society's objects, no agitational activity) come from its registered memorandum. They are binding and are quoted, not paraphrased into marketing claims.
- The voice is plain, modest and neighbourly ("Serving our neighbourhood, together."), with no NGO-marketing tone.

## Evidence on Hand

- Registration facts in `lib/site.ts`: Regd. No. 316 of 2023 (19 September 2023) under the Telangana Societies Registration Act, 2001; NGO Darpan ID TS/2023/0373333.
- Registration certificates exist as scans. They are not yet in the repo.
- Real activity numbers and outcomes exist. They are not yet provided, and figures must never be invented or estimated in their place.
- No activity photos exist. Do not use stock photos that pose as the Society's own work.
- No testimonials, press coverage or partner logos exist. Do not fabricate any.

## Product Principles

1. **Proof over persuasion.** Registration facts and the principles are the core content. Make them easy to verify, not decorative.
2. **Reachable in one tap.** Every contact route (WhatsApp, email) is immediate, above all on a phone.
3. **Never ask the public for money.** Nothing on the site may read as a fundraising appeal.
4. **Only real facts.** Every number, photo and claim must come from the Society. Gaps stay as gaps.
5. **Editable by volunteers.** Content stays in one plain data file that a non-developer can update.
