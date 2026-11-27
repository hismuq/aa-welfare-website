# A & A Welfare Society website

The official website of **A & A Welfare Society**, Tolichowki, Hyderabad.
Regd. No. 316 of 2023 under the Telangana Societies Registration Act, 2001 · NGO Darpan ID TS/2023/0373333.

Built with Next.js (App Router) and TypeScript, exported as a static site, so it needs no server or database.

## Pages

| Path | What it is |
|---|---|
| `/` | Home: registration, about, work, committee, membership, how funds are used, contact |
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

Almost everything (address, phone, registration, the About text, how the Society is funded, committee,
membership fees, focus areas) lives in **`lib/site.ts`**. Edit that file, rebuild, and re-upload.

Before going live:

1. Update the `committee` list and `committeeFiled` (the month it was filed) in `lib/site.ts` once the
   change in office bearers has been approved and filed with the Registrar.
2. Set `site.url` to the real domain.
3. "Send a WhatsApp message" is the site's main button (header, hero, footer and the phone bar, all
   using `site.contact.whatsappHref` and `site.mainAction`). If the number is not on WhatsApp, change
   those two values in `lib/site.ts` and the link in `app/links/page.tsx`.
4. `public/share.jpg` (the picture shown when the link is shared) is a screenshot of the home page's
   first screen; it only works once `site.url` is the real domain.

## Photos

The home page has two photo slots. Drop the Society's own photographs into `public/photos/` and rebuild:

| File | Where it shows |
|---|---|
| `public/photos/work.jpg` | under "What we do" (4:5; other shapes are cropped to fit) |
| `public/photos/committee.jpg` | under the committee list (4:5; other shapes are cropped to fit) |

A slot with no file simply does not render.

## Brand and layout

The look is written down in [DESIGN.md](DESIGN.md): the page reads like the Society's register, typed in
Atkinson Hyperlegible and stamped with its seal. It is built on the taste-skill 2.5.1 design kit, copied
into `public/assets/` (do not edit those files). Colours, fonts and type sizes are the `:root` block in
`app/layout.tsx` (the fonts load through `next/font`); page CSS is in `app/globals.css`. Logo files and the
seal are in `public/`.

## Contributions policy

The Society accepts contributions only from its members and their families. The site deliberately
has no public donation button or payment details.
