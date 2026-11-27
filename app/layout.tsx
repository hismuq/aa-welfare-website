import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/site";
import { KitScripts } from "@/components/KitScripts";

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

export const viewport: Viewport = { themeColor: "#fafbfa", viewportFit: "cover" };

const palette = `:root {
  --p-bg: #fafbfa; --p-surface: #eaf3f0; --p-ink: #1b2524; --p-muted: #676e6d;
  --p-accent: #0b5a55; --p-accent-ink: #fafbfa; --p-action: #0b5a55; --p-action-ink: #fafbfa;
  --p-inv-bg: #1b2524; --p-inv-surface: #283230; --p-inv-ink: #fafbfa; --p-inv-muted: #9da2a1;
  --p-inv-accent: #fafbfa; --p-inv-accent-ink: #1b2524; --p-inv-action: #fafbfa; --p-inv-action-ink: #1b2524;
  --font-display: "Geist", system-ui, sans-serif;
  --font-text: "Geist", system-ui, sans-serif;
  --display-weight: 400;
  --display-tracking: -0.035em;
  --display-tracking-xl: -0.045em;
}`;

const enter =
  "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);" +
  "document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap" />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/ui/cards.css" />
        <link rel="stylesheet" href="/assets/motion/motion.css" />
        <link rel="stylesheet" href="/assets/layout/layout.css" />
        <link rel="stylesheet" href="/assets/icons/icon.css" />
        <style dangerouslySetInnerHTML={{ __html: palette }} />
        <script dangerouslySetInnerHTML={{ __html: enter }} />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/word-highlight/moment.js" />
      </head>
      <body>
        {children}
        <KitScripts />
      </body>
    </html>
  );
}
