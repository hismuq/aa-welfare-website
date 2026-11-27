import Link from "next/link";
import { LogoMark } from "./Logo";
import { site } from "@/lib/site";

export function Footer() {
  const r = site.registration;
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <LogoMark size={44} variant="white" />
          <div>
            <p className="footer-name">{site.name}</p>
            <p>Regd. No. {r.number} · {r.act}</p>
            <p>NGO Darpan ID {r.darpanId}</p>
          </div>
        </div>
        <div>
          <p className="footer-head">Visit</p>
          {site.contact.addressLines.map((l) => <p key={l}>{l}</p>)}
        </div>
        <div>
          <p className="footer-head">Reach us</p>
          <p><a href={site.contact.phoneHref}>{site.contact.phone}</a></p>
          <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
          <p><Link href="/links/">All links</Link></p>
        </div>
      </div>
      <div className="container footer-base">
        <p>© {new Date().getFullYear()} {site.name}. A not-for-profit society.</p>
        <p>Education &amp; Literacy · Elder Care · Community Welfare</p>
      </div>
    </footer>
  );
}
