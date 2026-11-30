import { GlassOrbs } from "./GlassOrbs";
import { RegisterRow } from "./RegisterRow";
import { site } from "@/lib/site";

export function Footer() {
  const c = site.contact;
  const r = site.registration;
  return (
    <footer className="contact ground-inverse" id="contact" aria-labelledby="contact-h">
      <GlassOrbs variant="contact" />
      <div className="wrap">
        <h2 id="contact-h" className="contact__title">Talk to the Society</h2>
        <dl className="entries entries--margin">
          <RegisterRow label="WhatsApp"><a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}</a></RegisterRow>
          <RegisterRow label="Call"><a className="id" href={c.phoneHref}>{c.phone}</a></RegisterRow>
          <RegisterRow label="Email"><a href={`mailto:${c.email}`}>{c.email}</a></RegisterRow>
          <RegisterRow label="Office">
            <address><strong>{c.area}</strong> {c.directions}</address>
            <a href={c.mapsHref} target="_blank" rel="noopener noreferrer">Get directions</a>
          </RegisterRow>
        </dl>
        <div className="contact__legal">
          <p>Registered as {site.registeredName}, No. {r.number}, under the {r.act}.</p>
          <p>&copy; {new Date().getFullYear()} {site.name}. <a href="/links/">All links</a></p>
        </div>
      </div>
    </footer>
  );
}
