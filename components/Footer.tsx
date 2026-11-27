import { LogoMark } from "./Logo";
import { nav, site } from "@/lib/site";

export function Footer() {
  const c = site.contact;
  return (
    <footer className="footer closing footer--visit" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Talk to the Society on WhatsApp</h2>
            <p>Prefer a call or an email? Both are below.</p>
          </div>
          <a className="btn btn--primary" href={c.whatsappHref}>
            {site.mainAction}
            <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
          </a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <address className="footer__address">Owaisi Colony, Tolichowki</address>
              <p>{c.addressLines[0]}, MD Lines Road, beside One More Bakers and Sweets, Hyderabad 500008.</p>
              <p><a className="link" href={c.mapsHref} target="_blank" rel="noopener noreferrer">Get directions</a></p>
            </div>
            <div className="span-6 start-7 stack-4">
              <h3>Contact</h3>
              <p><a className="link" href={c.phoneHref}>{c.phone}</a></p>
              <p><a className="link" href={`mailto:${c.email}`}>{c.email}</a></p>
              <p><a className="link" href="/links/">All links</a></p>
            </div>
          </div>
          <nav className="footer__nav" aria-label="Footer">
            <a className="nav__logo" href="#top"><LogoMark size={24} />{site.name}</a>
            {nav.map((n) => (<a key={n.href} href={n.href}>{n.label}</a>))}
          </nav>
          <div className="footer__legal">
            <span>&copy; {new Date().getFullYear()} {site.name} · Regd. No. {site.registration.number}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
