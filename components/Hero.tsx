import { GlassOrbs } from "./GlassOrbs";
import { Icon } from "./Icon";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section className="hero ground-inverse" data-ui-pause-host aria-labelledby="hero-h">
      <GlassOrbs variant="hero" />
      <div className="wrap hero__copy">
        <h1 id="hero-h">{site.motto}</h1>
        <p className="hero__lead">{site.intro}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href={site.contact.whatsappHref}>{site.mainAction}</a>
          <a className="btn btn--glass" href="#record">See our registration</a>
        </div>
      </div>
      <a className="hero__cue" href="#about" aria-label="Scroll to About us"><Icon name="arrow" /></a>
    </section>
  );
}
