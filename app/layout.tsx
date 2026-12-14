import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./swiss.css";
import "./links.css";
import { site } from "@/lib/site";
import { KitScripts } from "@/components/KitScripts";

const text = Inter({ subsets: ["latin"], variable: "--face-text", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--face-mono", display: "swap" });
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600"], variable: "--face-display", display: "swap" });

const description = `${site.name} runs education, elder care and community welfare work for its members and community. Registered society No. ${site.registration.number}.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: a registered welfare society`, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  openGraph: {
    title: `${site.name}: a registered welfare society`,
    description: "Education, elder care and community welfare, run by its members.",
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    images: ["/share.jpg"],
  },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "other", "page-type": "service" },
};

export const viewport: Viewport = { themeColor: "#faf9f5", viewportFit: "cover" };

const tokens = `:root {
  --paper: #faf9f5; --paper-2: #efe9de; --ink: #141413; --graphite: #6c6a64; --hairline: #e6dfd8;
  --obsidian: #181715; --obsidian-2: #252320; --on-obsidian: #a09d96; --coral: #cc785c; --coral-deep: #a9583e;
  --p-bg: var(--paper); --p-surface: var(--paper-2); --p-ink: var(--ink); --p-muted: var(--graphite);
  --p-accent: var(--coral-deep); --p-accent-ink: var(--paper); --p-action: var(--coral-deep); --p-action-ink: var(--paper);
  --p-inv-bg: var(--obsidian); --p-inv-surface: var(--obsidian-2); --p-inv-ink: var(--paper); --p-inv-muted: var(--on-obsidian);
  --p-inv-accent: var(--paper); --p-inv-accent-ink: var(--obsidian); --p-inv-action: var(--paper); --p-inv-action-ink: var(--obsidian);
  --rule: var(--hairline);
  --font-display: var(--face-display), Garamond, "Times New Roman", serif;
  --font-text: var(--face-text), system-ui, sans-serif;
  --font-mono: var(--face-mono), ui-monospace, monospace;
  --display-weight: 500;
  --display-tracking: -0.02em;
  --t-poster: clamp(42px, 7.4vw + 4px, 112px);
  --t-h1: var(--t-poster);
  --t-h2: clamp(32px, 2.4vw + 22px, 56px);
  --t-statement: clamp(24px, 1.1vw + 19.7px, 36px);
  --t-h3: clamp(24px, 0.6vw + 21.7px, 30px);
  --t-lead: clamp(19px, 0.381vw + 17.51px, 23px);
  --t-body: clamp(18px, 0.095vw + 17.63px, 19px);
  --t-small: 16px;
  --t-label: 14px;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --sec-pad: 128px;
}
@media (max-width: 639px) { :root { --sec-pad: 72px; } }`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${text.variable} ${mono.variable} ${display.variable}`} data-type="service" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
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
