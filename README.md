# A & A Welfare Society website

The official website of **A & A Welfare Society**, Tolichowki, Hyderabad.
Regd. No. 316 of 2023 under the Telangana Societies Registration Act, 2001 · NGO Darpan ID TS/2023/0373333.

Built with Next.js (App Router) and TypeScript, exported as a static site, so it needs no server or database.

## Pages

| Path | What it is |
|---|---|
| `/` | Home: registration, about, work, how funds are used, contact |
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

### Other hosts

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

Almost everything (registration, the WhatsApp link and email, the About text, how the Society is funded,
focus areas) lives in **`lib/site.ts`**. Edit that file, rebuild, and re-upload.

The site deliberately shows no committee, membership details, office address or phone number.

Before going live:

1. Set `site.url` to the real domain.
2. "Send a WhatsApp message" is the site's main button (hero, footer, the phone bar and the top of
   `/links/`, all using `site.contact.whatsappHref` and `site.mainAction`). If the number is not on
   WhatsApp, change those two values in `lib/site.ts`.
3. `public/share.jpg` (the picture shown when the link is shared) is a screenshot of the home page's
   first screen; it only works once `site.url` is the real domain.

## Photos

The home page has one photo slot. Drop the Society's own photograph into `public/photos/` and rebuild:

| File | Where it shows |
|---|---|
| `public/photos/work.jpg` | under "What we do" (4:5; other shapes are cropped to fit) |

A slot with no file simply does not render.

## Brand and layout

The look is written down in [DESIGN.md](DESIGN.md): a warm cream page with serif headlines (Cormorant
Garamond), Inter body text and a sparing coral accent, adapted from the getdesign.md "Claude" design. It is built on the taste-skill 2.5.1 design kit, copied
into `public/assets/` (do not edit those files). Colours, fonts and type sizes are the `:root` block in
`app/layout.tsx` (the fonts load through `next/font`); page CSS is in `app/globals.css`. Logo files and the
seal are in `public/`.

## Contributions policy

The Society accepts contributions only from its members and their families. The site deliberately
has no public donation button or payment details.
