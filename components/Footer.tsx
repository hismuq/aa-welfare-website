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
        <div className="contact__grid">
          <dl className="entries contact__reach">
            <RegisterRow label="WhatsApp"><a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}</a></RegisterRow>
            <RegisterRow label="Email"><a href={`mailto:${c.email}`}>{c.email}</a></RegisterRow>
          </dl>
        </div>
        <div className="contact__legal">
          <p>Registered as {site.registeredName}, No. {r.number}, under the {r.act}.</p>
          <p>&copy; {new Date().getFullYear()} {site.name}. <a href="/links/">All links</a></p>
        </div>
      </div>
    </footer>
  );
}
