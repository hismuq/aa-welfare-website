import type { Metadata } from "next";
import Link from "next/link";
import { LogoMark } from "@/components/Logo";
import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Links" };

export default function Links() {
  const c = site.contact;
  const items: { href: string; label: string; icon: IconName; primary?: boolean; external?: boolean }[] = [
    { href: c.phoneHref, label: `Call ${c.phone}`, icon: "phone", primary: true },
    { href: c.whatsappHref, label: "Message on WhatsApp", icon: "chat", external: true },
    { href: `mailto:${c.email}`, label: "Email the Society", icon: "mail" },
    { href: c.mapsHref, label: "Office location", icon: "pin", external: true },
    { href: site.darpanHref, label: `NGO Darpan · ${site.registration.darpanId}`, icon: "shield", external: true },
  ];
  return (
    <main className="links-page">
      <div className="links-wrap">
        <span className="links-logo"><LogoMark size={64} title={site.name} /></span>
        <h1>{site.name}</h1>
        <p className="muted center">{site.tagline}</p>
        <div className="links-list">
          {items.map((i) => (
            <a key={i.label} href={i.href} className={i.primary ? "link-btn link-btn-primary" : "link-btn"}
               {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              <Icon name={i.icon} /> {i.label}
            </a>
          ))}
          <Link href="/" className="link-btn">Visit our website</Link>
        </div>
        <p className="links-note">
          Members only: contributions are accepted from members and their families by bank transfer
          to the Society’s account. Ask the Treasurer for details.
        </p>
        <p className="links-foot">Regd. No. {site.registration.number} · {site.registration.act}</p>
      </div>
    </main>
  );
}
