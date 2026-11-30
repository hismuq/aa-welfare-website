import { GlassOrbs } from "./GlassOrbs";
import { PointerLight } from "./PointerLight";
import { site } from "@/lib/site";

export function Hero() {
  const words = site.motto.trim().split(" ");
  const last = words.pop();
  return (
    <section className="hero ground-inverse" data-ui-pause-host aria-labelledby="hero-h">
      <div className="wrap hero__copy">
        <div className="hero__poster">
          <GlassOrbs variant="hero" />
          <h1 id="hero-h">
            {words.join(" ")} <span className="hero__last">{last}</span>
          </h1>
        </div>
        <div className="hero__folio">
          <p className="hero__lead">{site.intro}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href={site.contact.whatsappHref}>{site.mainAction}</a>
            <a className="btn btn--glass" href="#record">See our registration</a>
          </div>
        </div>
        <p className="hero__dateline">
          <span>Registered No. {site.registration.number}</span>
          <span>{site.contact.area}, {site.contact.locality}</span>
        </p>
      </div>
      <PointerLight />
    </section>
  );
}
