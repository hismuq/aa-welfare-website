import { LogoMark } from "./Logo";
import { focusAreas, nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="#top"><LogoMark size={28} />{site.name}</a>
        <nav className="nav__links" aria-label="Main">
          {nav.map((n) =>
            n.href === "#work" ? (
              <div className="nav__item" key={n.href}>
                <a className="nav__link" href={n.href}>
                  {n.label}{" "}
                  <svg className="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </a>
                <div className="nav__menu">
                  <div className="wrap grid">
                    <div className="menu-col span-4">
                      <p className="t-label">Areas of work</p>
                      {focusAreas.map((f) => (
                        <a key={f.title} href="#work">{f.title}<span>{f.short}</span></a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="nav__item" key={n.href}><a className="nav__link" href={n.href}>{n.label}</a></div>
            ),
          )}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={site.contact.whatsappHref}>{site.mainAction}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}
