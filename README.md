# A & A Welfare Society website

The official website of **A & A Welfare Society**, Tolichowki, Hyderabad.
Regd. No. 316 of 2023 under the Telangana Societies Registration Act, 2001 · NGO Darpan ID TS/2023/0373333.

Built with Next.js (App Router) and TypeScript, exported as a static site, so it needs no server or database.

## Pages

| Path | What it is |
|---|---|
| `/` | Home: about, focus areas, commitments, committee, membership, registration, contact |
| `/links/` | Phone-friendly link page for WhatsApp, Instagram or visiting cards |

## Run it on your computer

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # open http://localhost:3000
```

## Build for hosting

```bash
npm run build      # writes the finished site to /out
npm start          # preview the /out folder locally
```

Upload the contents of `out/` to any web host, or connect the repository to:

- **Vercel**: import the repo; no settings needed.
- **Netlify**: build command `npm run build`, publish directory `out`.
- **Hostinger / cPanel**: upload the `out/` folder.

### GitHub Pages

`.github/workflows/deploy-pages.yml` builds and publishes the site on every push to `main`.

1. The repository must be public (free GitHub plan).
2. Settings → Pages → Source: **GitHub Actions**.
3. Settings → Pages → Custom domain: the domain, then tick **Enforce HTTPS** once the certificate
   is issued.
4. Put the same domain in `public/CNAME` and in `url` in `lib/site.ts`.

The site only works on its custom domain: at `<user>.github.io/aa-welfare-website/` the styles and
scripts fail to load. GitHub Pages cannot send custom security headers (HSTS, frame blocking).

## Updating content

Almost everything (address, phone, registration, committee, membership fees, focus areas) lives in
**`lib/site.ts`**. Edit that file, rebuild, and re-upload.

Before going live:

1. Update the `committee` list in `lib/site.ts` once the change in office bearers has been approved
   and filed with the Registrar.
2. Set `site.url` to the real domain.
3. If the phone number is not on WhatsApp, remove the WhatsApp links in `app/page.tsx` and `app/links/page.tsx`.

## Brand

Colours and fonts are in the top of `app/globals.css`:
teal `#0B5A55`, deep teal `#083F3C`, gold `#C8932E`, mint `#EAF3F0`, ink `#1B2524`;
Plus Jakarta Sans (headings) and Inter (body). Logo files are in `public/`.

## Contributions policy

The Society accepts contributions only from its members and their families. The site deliberately
has no public donation button or payment details.
