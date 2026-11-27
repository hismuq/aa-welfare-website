import Link from "next/link";
import { LogoMark } from "./Logo";
import { Icon } from "./Icon";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <LogoMark size={40} />
          <span className="brand-text">
            <span className="brand-name">A &amp; A</span>
            <span className="brand-sub">Welfare Society</span>
          </span>
        </Link>
        <nav className="nav-desktop" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>{n.label}</a>
          ))}
          <a className="btn btn-small" href={site.contact.phoneHref}>
            <Icon name="phone" size={16} /> Call us
          </a>
        </nav>
        <details className="nav-mobile">
          <summary aria-label="Open menu"><Icon name="menu" size={24} /></summary>
          <nav aria-label="Mobile">
            {nav.map((n) => (
              <a key={n.href} href={n.href}>{n.label}</a>
            ))}
            <a href={site.contact.phoneHref}>Call {site.contact.phone}</a>
          </nav>
        </details>
      </div>
    </header>
  );
}
