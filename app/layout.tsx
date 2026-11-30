import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible_Mono, Atkinson_Hyperlegible_Next, Newsreader } from "next/font/google";
import "./globals.css";
import "./glass.css";
import "./links.css";
import { site } from "@/lib/site";
import { KitScripts } from "@/components/KitScripts";

const text = Atkinson_Hyperlegible_Next({ subsets: ["latin"], variable: "--face-text", display: "swap" });
const mono = Atkinson_Hyperlegible_Mono({ subsets: ["latin"], variable: "--face-mono", display: "swap" });
const serif = Newsreader({ subsets: ["latin"], axes: ["opsz"], style: ["normal"], variable: "--face-serif", display: "swap" });

const description = `${site.name} runs education, elder care and community welfare work in Tolichowki, Hyderabad. Registered society No. ${site.registration.number}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: welfare society in Tolichowki, Hyderabad`, template: `%s | ${site.name}` },
  description,
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: `${site.name}: welfare society in Tolichowki, Hyderabad`,
    description: "Education, elder care and community welfare, run by members in Tolichowki.",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = { themeColor: "#021f1e", viewportFit: "cover" };

const tokens = `:root {
  --abyss: #021f1e; --deep: #063c39; --teal: #0b5a55; --fade: #6fa79e; --mist: #e6f0ed; --pale: #f4f8f7;
  --on-teal: #d3e6e1; --foil: #e2b65c; --seal-gold: #c8932e;
  --rim-cyan: #7ef0e0; --rim-rose: #ff9fc4; --rim-gold: #f3d68e;
  --p-bg: var(--pale); --p-surface: var(--mist); --p-ink: #12211f; --p-muted: #4e5f5b;
  --p-accent: var(--teal); --p-accent-ink: var(--pale); --p-action: var(--teal); --p-action-ink: var(--pale);
  --p-inv-bg: var(--deep); --p-inv-surface: var(--abyss); --p-inv-ink: #fbfcfb; --p-inv-muted: var(--on-teal);
  --p-inv-accent: var(--foil); --p-inv-accent-ink: var(--abyss); --p-inv-action: #fbfcfb; --p-inv-action-ink: var(--teal);
  --rule: #cfdbd7;
  --font-serif: var(--face-serif), Georgia, serif;
  --font-display: var(--font-serif);
  --font-text: var(--face-text), system-ui, sans-serif;
  --font-mono: var(--face-mono), ui-monospace, monospace;
  --display-weight: 350;
  --display-tracking: -0.02em;
  --display-tracking-xl: -0.025em;
  --t-display: clamp(48px, 4.19vw + 31.66px, 92px);
  --t-poster: clamp(48px, 8.4vw + 7px, 128px);
  --t-statement: clamp(30px, 0.952vw + 26.29px, 40px);
  --t-h1: var(--t-display);
  --t-h2: clamp(34px, 1.714vw + 27.31px, 52px);
  --t-h3: clamp(24px, 0.381vw + 22.51px, 28px);
  --btn-h: 48px;
  --t-lead: clamp(19px, 0.381vw + 17.51px, 23px);
  --t-body: clamp(18px, 0.095vw + 17.63px, 19px);
  --t-small: 16px;
  --t-label: 15px;
  --sec-pad: 96px;
}
@media (max-width: 639px) { :root { --sec-pad: 64px; } }`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${mono.variable} ${serif.variable}`} data-type="service" data-radius="round" data-buttons="pill" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: tokens }} />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
