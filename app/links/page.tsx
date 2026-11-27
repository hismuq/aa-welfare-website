import type { Metadata } from "next";
import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Links" };

export default function Links() {
  const c = site.contact;
  const r = site.registration;
  const rows: { href: string; icon: IconName; label: React.ReactNode; external?: boolean }[] = [
    { href: c.whatsappHref, icon: "chat", label: "Message on WhatsApp", external: true },
    { href: `mailto:${c.email}`, icon: "mail", label: "Email the Society" },
    { href: c.mapsHref, icon: "pin", label: "Office location", external: true },
    { href: site.darpanHref, icon: "shield", label: <>NGO Darpan <span className="id">{r.darpanId}</span></>, external: true },
    { href: "/", icon: "home", label: "Visit our website" },
  ];
  return (
    <main className="links-page">
      <div className="links-wrap">
        <div className="links-head">
          <h1>{site.name}</h1>
          <p>{site.tagline}</p>
          <img className="links-seal" src="/seal.svg" alt={`Seal of ${site.name}`} width={104} height={104} />
        </div>
        <a className="btn btn--primary links-call" href={c.phoneHref}><Icon name="phone" />Call <span className="id">{c.phone}</span></a>
        <ul className="links-list">
          {rows.map((row) => (
            <li key={row.href}>
              <a href={row.href} {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}><Icon name={row.icon} />{row.label}</a>
            </li>
          ))}
        </ul>
        <p className="links-note"><strong>{site.membersNote.title}:</strong> {site.membersNote.text}</p>
        <p className="links-foot">Regd. No. {r.number} under the {r.act}.</p>
      </div>
    </main>
  );
}
