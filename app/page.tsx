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
    email: c.email,
  };

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <div className="sections">
          <section className="reg reg--about" id="about" aria-labelledby="about-h">
            <h2 id="about-h" className="sr-only">About us</h2>
            <div className="wrap about">
              <p className="statement">{site.about}</p>
              <div className="about__record">
                <RecordPanel id="record" title="On the record" seal>
                  <RegisterRow label="Registration"><span className="sheet__number">{r.number}</span>{r.date}</RegisterRow>
                  <RegisterRow label="Act">{r.act}</RegisterRow>
                  <RegisterRow label="NGO Darpan ID"><span className="id">{r.darpanId}</span></RegisterRow>
                  <RegisterRow label="Works on">{site.tagline}</RegisterRow>
                  <RegisterRow label="Funded by">{site.funding}</RegisterRow>
                </RecordPanel>
                <a className="btn btn--secondary" href={site.darpanHref} target="_blank" rel="noopener noreferrer">Check on NGO Darpan</a>
              </div>
            </div>
          </section>

          <RegisterSection id="work" title="What we do" note="Each aim comes from the Society’s registered memorandum." ground="deep">
            <ul className="aims">
              {focusAreas.map((f) => (
                <li className="aim" key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>
              ))}
            </ul>
            {workPhoto && (
              <figure className="reg__photo"><img src={workPhoto.src} alt={workPhoto.alt} loading="lazy" /></figure>
            )}
          </RegisterSection>

          <RegisterSection id="funds" title="How funds are used" note="Quoted from the Society’s memorandum." className="reg--clauses">
            <ul className="clauses">
              {principles.map((p) => (<li key={p}>{p}</li>))}
            </ul>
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
