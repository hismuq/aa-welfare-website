import { MonogramPlate } from "./MonogramPlate";
import { PlatePointer } from "./PlatePointer";
import { site } from "@/lib/site";

export function Hero() {
  const r = site.registration;
  return (
    <section className="masthead" aria-labelledby="hero-h">
      <div className="wrap masthead__grid">
        <p className="masthead__meta">
          <span>Registered society</span>
          <span>No. {r.number}</span>
          <span>{r.date}</span>
        </p>
        <h1 id="hero-h" className="masthead__title">{site.motto}</h1>
        <div className="masthead__folio">
          <p className="masthead__lead">{site.intro}</p>
          <div className="masthead__actions">
            <a className="btn btn--primary" href={site.contact.whatsappHref}>{site.mainAction}</a>
            <a className="btn btn--secondary" href="#record">See our registration</a>
          </div>
        </div>
        <MonogramPlate />
      </div>
      <PlatePointer />
    </section>
  );
}
