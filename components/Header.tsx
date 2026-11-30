import { LogoMark } from "./Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="nav nav--tone nav--glass">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="#top"><LogoMark size={28} variant="white" />{site.name}</a>
        <nav className="nav__links" aria-label="Main">
          {nav.map((n) => (
            <div className="nav__item" key={n.href}><a className="nav__link" href={n.href}>{n.label}</a></div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary btn--contact" href="#contact">Contact</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
