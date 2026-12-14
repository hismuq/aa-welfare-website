import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { RegisterRow } from "@/components/RegisterRow";
import { RegisterSection } from "@/components/RegisterSection";
import { RecordPanel } from "@/components/RecordPanel";
import { focusAreas, principles, site } from "@/lib/site";
import { photo } from "@/lib/photos";

export default function Home() {
  const r = site.registration;
  const c = site.contact;
  const workPhoto = photo("work");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    legalName: site.registeredName,
    url: site.url,
    logo: new URL("/logo-mark.svg", site.url).href,
    description: site.intro,
    email: c.email,
    foundingDate: r.dateIso,
    identifier: [
      { "@type": "PropertyValue", propertyID: "Registration No.", value: r.number, description: r.act },
      { "@type": "PropertyValue", propertyID: "NGO Darpan ID", value: r.darpanId },
    ],
    knowsAbout: focusAreas.map((f) => f.title),
  };

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="sections">
          <section className="reg reg--about" id="about" aria-labelledby="about-h">
            <div className="wrap about">
              <div className="about__text">
                <p className="sec-index">01 / About</p>
                <h2 id="about-h" className="sr-only">About us</h2>
                <p className="statement">{site.about}</p>
              </div>
              <div className="about__record">
                <RecordPanel id="record" title="On the record" seal>
                  <RegisterRow label="Registration"><span className="record__number">{r.number}</span>{r.date}</RegisterRow>
                  <RegisterRow label="Act">{r.act}</RegisterRow>
                  <RegisterRow label="NGO Darpan ID"><span className="id">{r.darpanId}</span></RegisterRow>
                  <RegisterRow label="Works on">{site.tagline}</RegisterRow>
                  <RegisterRow label="Funded by">{site.funding}</RegisterRow>
                </RecordPanel>
                <a className="btn btn--secondary" href={site.darpanHref} target="_blank" rel="noopener noreferrer">Check on NGO Darpan</a>
              </div>
            </div>
          </section>

          <RegisterSection id="work" index="02 / Work" title="What we do" note="Each aim comes from the Society’s registered memorandum." ground="deep">
            <ul className="aims">
              {focusAreas.map((f, i) => (
                <li className="aim" key={f.title}>
                  <span className="aim__no" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ul>
            {workPhoto && (
              <figure className="reg__photo"><img src={workPhoto.src} alt={workPhoto.alt} loading="lazy" /></figure>
            )}
          </RegisterSection>

          <RegisterSection id="funds" index="03 / Funds" title="How funds are used" note="Quoted from the Society’s memorandum." className="reg--clauses">
            <ol className="clauses">
              {principles.map((p) => (<li key={p}>{p}</li>))}
            </ol>
          </RegisterSection>
        </div>
      </main>
      <Footer />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}</a>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
