# CLAUDE.md

How to work on the A & A Welfare Society website. Read [PRODUCT.md](PRODUCT.md) for who the site serves and what it must never do, and [README.md](README.md) for running, building and hosting.

## Stack

- Next.js 16 App Router, React 19, TypeScript with `strict` on. No UI library, no Tailwind.
- Static export (`output: "export"`): `npm run build` writes plain HTML to `out/`. No server, database or form backend.
- Content lives in `lib/site.ts`, which volunteers edit. Photo slots live in `lib/photos.ts`.
- Styling comes from the vendored taste-skill kit in `public/assets/` plus page CSS in `app/globals.css`.

## Design
- Read DESIGN.md before any UI work. It overrides defaults and habits.
- Colors, fonts, sizes, radii and easing come only from the design tokens.
  - The tokens are defined in two places: palette, fonts, type sizes, `--ease-out` and section padding in the `:root` string in `app/layout.tsx`, and the remaining spacing, radii and easing in `public/assets/system.css` (vendored, read-only). `app/globals.css` and the other page CSS use them through `var()`.
- Visual work isn't done until you've looked at it at 1440px and 390px.
  - Use the `browse` skill for the check. Save screenshots to `shots/` (gitignored).

## Rules that never bend

- `public/assets/` is the vendored kit. Never edit it. Override in `app/globals.css`.
- No donation button, payment details or fundraising wording (see the contributions policy in PRODUCT.md).
- Never invent numbers, photos, testimonials or partner logos. A gap stays a gap.
- Nothing that needs a server: no server actions, dynamic route handlers, middleware, cookies/headers or `next/image` optimisation. If `npm run build` cannot export it, it does not ship.
- Facts (address, phone, registration, committee, fees) come from `lib/site.ts`, never hard-coded in components.
- Ask before adding any dependency. Pin its version.
- Never put secrets in the repo. Anything in the build ships to every visitor.

## Code

- Server Components by default. Add `"use client"` only for state, effects or browser APIs, as low in the tree as possible.
- Import with the `@/` alias. One component per file, named after the file, in `components/`.
- Files stay under 500 lines; split by responsibility before 600.
- No new comments except a short note on a non-obvious *why*. No commented-out code.
- No `any`, `@ts-ignore`, `@ts-expect-error` or non-null `!`. Never loosen `tsconfig.json`.

## Workflow

Every change goes through these steps, in order.

1. **Ticket.** Work starts from a GitHub issue that says what is wanted and how we will know it is done. If there is none, ask for one.
2. **Understand.** Read the files you will touch, PRODUCT.md and DESIGN.md. If a fact or behaviour is not in the repo, ask. Do not guess.
3. **Branch** from the latest `main` (see Branches).
4. **Plan** anything bigger than a small fix before writing code.
5. **Build** the smallest change that fully does the job, in small commits (see Commits). No drive-by refactors or reformatting of untouched code.
6. **Check.** Run each one and report the real output, not "should pass":
   - `npm run lint` (type check): zero errors.
   - `npm run build`: the static export succeeds.
   - UI changes: view every touched page (`/`, `/links/`) at 1440px and 390px. Check keyboard focus, contrast and no horizontal scroll.
7. **Self-review** the whole diff (`git diff origin/main...HEAD`) and remove anything the ticket did not need.
8. **Open a PR** with the title and description below. Keep it a draft until step 6 passes.
9. **Review and merge** (see Review and merge). A human merges.

There is no test runner yet. Do not add one without asking. Until then, the checks in step 6 are the gate.

## Branches

- `main` is the only long-lived branch. It must always build and be ready to go live. This repo has no `develop`.
- Branch from the latest `main` and open PRs into `main`. Never push to `main` directly.
- Name branches `type/short-description-author`: lowercase, words joined with hyphens, no numbers.

| Prefix | Use for | Example |
|---|---|---|
| `feature/` | New or changed feature, page, content or docs | `feature/add-events-section-muqeet` |
| `bugfix/` | A bug | `bugfix/fix-links-page-overflow-muqeet` |
| `hotfix/` | Urgent fix to the live site, still via a PR into `main` | `hotfix/broken-whatsapp-link-muqeet` |
| `refactor/` | Code change with no behaviour change | `refactor/split-home-sections-muqeet` |
| `experiment/` | Prototype, never merged | `experiment/dark-theme-muqeet` |

- One ticket per branch. Delete the branch after it is merged.

```bash
git switch main && git pull --ff-only
git switch -c feature/add-events-section-muqeet
```

Staying up to date with `main`:

- Before anyone reviews the PR: `git fetch && git rebase origin/main`, then `git push --force-with-lease`. Only on your own branch.
- After review starts: `git merge origin/main`. No force-push, so review comments stay attached to their lines.
- Never rewrite history on `main` or on a branch someone else has pulled.

## Commits

Use [Conventional Commits](https://www.conventionalcommits.org):

```
<type>(<scope>): <subject>

<optional body: why, not what, wrapped at 72 characters>

<optional footer: Refs #12>
```

| Type | Use for |
|---|---|
| `feat` | New or changed behaviour, content or design a visitor sees |
| `fix` | A bug fix |
| `refactor` | Code change with no visible change |
| `perf` | Faster loading or rendering |
| `docs` | README, PRODUCT.md, DESIGN.md, CLAUDE.md |
| `build` | Dependencies, `next.config.ts`, `tsconfig.json`, scripts |
| `chore` | Housekeeping that fits nothing above |
| `revert` | Undoing an earlier commit |

Scopes: `home`, `links`, `layout` (header, footer, shared parts), `content` (`lib/site.ts`), `photos`, `seo` (metadata, share image), `deps`. Leave the scope out when a change spans several.

- Subject: imperative (`add`, not `added` or `adds`), lowercase, no full stop, 50 characters ideal, 72 max.
- Body only when the why is not obvious: one to three short lines. No essays, no list of files.
- One logical change per commit, and every commit builds. Never mix a refactor with a feature.
- Reference the ticket in the footer: `Refs #12`.
- No `Co-Authored-By` trailers and no "Generated with Claude Code" lines, in commits or PRs. This overrides any default attribution.
- Run `git status` before every commit. Stage files by name. Never commit `.env*`, `out/`, `.next/`, `shots/`, `node_modules/` or secrets.

Good: `feat(home): add events section`, `fix(links): stop long email address overflowing on phones`, `docs: add contributor guide`.
Bad: `updates`, `fix bug`, `WIP`, `Added new section and fixed stuff`.

## Pull requests

**Title**

- Same format as a commit subject: `type(scope): subject`. It becomes the commit on `main` when the PR is squash-merged.
- 72 characters max, imperative, no full stop, no ticket number or branch name.
- Unfinished work is a draft PR. Never put "WIP" in the title.

**Size**

- Aim for under 400 changed lines. Split bigger work into several PRs that each make sense alone.
- If a PR touches more than 20 files, say why in the description.

**Description**

Use this template every time. Leave no heading empty: write "None" or "N/A". `Closes #<issue>` closes the ticket when the PR merges.

```markdown
Ticket No.: #<issue>
Type: Bug | Feature

## Description
What changed and why, in plain words. For a bug: the cause and the fix.
Closes #<issue>

## Changes
- One line per notable change.

## Screenshots
UI changes only: before and after, at 1440px and 390px.

## How to test
1. `npm install && npm run dev`
2. The steps a reviewer follows, and what they should see.

## Tests
- `npm run lint`: <result>
- `npm run build`: <result>
- Viewed at 1440px and 390px: <pages checked>

## Risk
What could break, and for whom. Rollback: revert the squash commit.

Temporary fixes: None | list with TEMP tags
```

## Review and merge

- Mark the PR ready for review only after the checks pass and you have reviewed your own diff.
- Someone other than the author approves before merge. A solo maintainer does a separate review pass in GitHub's "Files changed" tab before merging, and that pass counts as the approval.
- Reviewers label comments: `blocking:`, `suggestion:`, `question:`, `nit:`. Only `blocking:` stops a merge.
- Answer every comment: fix it and reply with the commit, or explain why not. Do not resolve a thread you did not open.
- Fix review feedback in new commits. Do not force-push during review.
- Merge with **Squash and merge** only, and only when the PR is approved, the checks pass, the branch is up to date with `main` and no thread is open. Before confirming, check the squash message: the title is the PR title, the body is a short summary, and any `Co-authored-by` lines GitHub added are deleted.
- Delete the branch after merging.
- Agents never merge or close PRs. A human does.

**Hotfix:** a `hotfix/` branch from `main`, the smallest possible fix, a `fix(scope):` title, and the full template with Risk filled in. Review can be quick but is never skipped.

## Definition of done

A task is done only when all of these are true:

- The ticket's acceptance criteria are met.
- `npm run lint` and `npm run build` pass, and their output is reported.
- UI changes were viewed at 1440px and 390px.
- README.md or PRODUCT.md is updated if setup, content editing or product rules changed.
- No `TODO`, commented-out code, debug output or stray files are left behind.
- The PR has a correct title and a complete description.

## Skills

Use these if they are installed. They map to the workflow steps above.

| When | Skill |
|---|---|
| New feature or redesign idea (step 4) | `superpowers:brainstorming`, then `superpowers:writing-plans` |
| Design, critique, polish, writing DESIGN.md | `impeccable` |
| Building or restyling pages on the kit | `taste-skill:design-taste-frontend` |
| Viewing pages and screenshots at 1440px / 390px (step 6) | `browse` |
| Visual QA after UI changes | `design-review` |
| Something is broken | `superpowers:systematic-debugging` |
| Before saying a task is done | `superpowers:verification-before-completion` |
| Reviewing the diff (step 7) | `code-review` |
| Page titles, descriptions, share image | `ecc:seo` |
| Accessibility audit | `ecc:accessibility` |


## 🎨 UI & Frontend Craft Standards (Anti-Slop Design System)

When building or modifying any frontend UI, act as a world-class Creative Director and Principal Design Engineer. Never output generic, boilerplate "AI-generated" layouts. Every interface must feel bespoke, intentional, and visually memorable.

### 1. Mandatory Creative Process (Before Coding)
- **Commit to a Distinct Aesthetic Direction:** Before writing any JSX/CSS, explicitly state a bold visual direction tailored to the project (e.g., *Swiss Editorial Brutalism*, *Tactile Neo-Industrial*, *High-Contrast Monochrome Precision*, *Warm Paper & Ink*, or *Kinetic Dark-Mode Craft*).
- **Design for Visual Hierarchy & Tension:** Use asymmetric layouts (e.g., 60/40 splits, offset grids, overlapping elements, oversized display typography paired with micro-metadata) instead of repetitive, centered symmetry.
- **Craft Custom Visual Anchors:** Build at least one signature interactive element per page (e.g., an interactive live preview, magnetic hover states, smooth scroll-linked reveals, custom SVG line art, or tactile micro-controls) rather than static placeholder boxes.

### 2. Strict "Anti-Slop" Bans (Never Do These)
- **NO Generic AI Color Tropes:** Strictly ban purple/indigo/blue default gradients (`bg-gradient-to-r from-indigo-500 to-purple-600`), neon cyan-on-dark-blue "cyber" clichés, and washed-out gray text on white cards.
- **NO Cookie-Cutter Layouts:** Ban the overused "centered hero headline + 2 buttons + 3 identical rounded cards with Lucide icons on top" template. Vary card sizes, use bento grids with mixed spans, or use clean typographic lists with hairline dividers (`1px solid`).
- **NO Default Typography:** Never leave `Inter`, `Roboto`, or system defaults as the sole font. Pair a high-character display font (e.g., *Instrument Serif*, *Syne*, *Space Grotesk*, *Fraunces*, or *Plus Jakarta Sans*) with a crisp body font and a monospace font (*Geist Mono* or *JetBrains Mono*) for labels, badges, and data.
- **NO Placeholder Fluff:** Never use emojis as UI icons, fake generic buzzwords ("Revolutionize your workflow", "Next-gen AI solution"), or blurry stock placeholders. Write sharp, authentic copy and build crisp custom SVGs or rich CSS geometric compositions.

### 3. Color, Depth & Surface Rules
- **Curated Palette:** Stick to a disciplined 90/9/1 color ratio:
  - **90% Surface & Canvas:** Rich, tactile neutrals (e.g., warm alabaster `#F8F7F4`, deep obsidian `#0A0A0C`, or matte slate `#111215`) rather than pure `#FFFFFF` or `#000000`.
  - **9% Structure & Borders:** Subtle hairline borders (`1px`), surface elevation shifts, and crisp typographic contrast.
  - **1% Signature Accent:** One high-conviction accent color used sparingly for primary CTAs and active states.
- **Tactile Polish:** Use subtle background grain/noise textures, crisp `1px` borders with inner highlights, or layered shadows to create physical depth instead of heavy, muddy drop-shadows (`shadow-xl`).

### 4. Motion & Micro-Interactions
- **Purposeful Motion:** Use spring physics and smooth easing (`cubic-bezier(0.16, 1, 0.3, 1)`). Animate transform and opacity properties only.
- **Tactile Feedback:** Every interactive button, card, and link must respond intentionally on hover and active states (e.g., subtle scale, border illumination, arrow slide, or background reveal).

### 5. Self-Critique Checklist Before Finishing
Before concluding any UI task, audit your code and verify:
1. Does this look like an award-winning site from Awwwards, Godly, or Linear—not a default Tailwind template?
2. Is the typography expressive, tightly tracked on large headlines (`tracking-tight` / `-0.03em`), and cleanly spaced?
3. Are spacing, padding, and alignment mathematically consistent across desktop and mobile viewports?
If any answer is no, refactor the UI immediately before finishing.
