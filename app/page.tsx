import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { RegisterRow } from "@/components/RegisterRow";
import { RegisterSection } from "@/components/RegisterSection";
import { committee, committeeFiled, focusAreas, principles, site } from "@/lib/site";
import { photo } from "@/lib/photos";

export default function Home() {
  const r = site.registration;
  const c = site.contact;
  const m = site.membership;
  const workPhoto = photo("work");
  const committeePhoto = photo("committee");

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: site.name,
    email: c.email,
    telephone: c.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: c.addressLines.slice(0, 3).join(", "),
      addressLocality: c.locality,
      postalCode: c.postalCode,
      addressRegion: c.region,
      addressCountry: c.country,
    },
  };

  return (
    <>
      <Header />
      <main id="top">
        <div className="leaf">
          <section className="reg reg--hero" aria-labelledby="hero-h">
            <div className="wrap">
              <p className="reg__field">Name</p>
              <h1 id="hero-h" className="reg__name">{site.name}</h1>
              <div className="ledger">
                <dl className="entries entries--margin">
                  <RegisterRow label="Registration">{r.number}, {r.date}</RegisterRow>
                  <RegisterRow label="Act">{r.act}</RegisterRow>
                  <RegisterRow label="NGO Darpan ID"><span className="id">{r.darpanId}</span></RegisterRow>
                  <RegisterRow label="Works on">{site.tagline}</RegisterRow>
                  <RegisterRow label="Funded by">{site.funding}</RegisterRow>
                </dl>
              </div>
              <img className="seal" src="/seal.svg" alt={`Seal of ${site.name}`} width={300} height={300} />
              <div className="btn-row">
                <a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}</a>
                <a className="btn btn--secondary" href={site.darpanHref} target="_blank" rel="noopener noreferrer">Check on NGO Darpan</a>
              </div>
            </div>
          </section>

          <RegisterSection id="about" title="About us">
            <p className="statement">{site.about}</p>
          </RegisterSection>

          <RegisterSection id="work" title="What we do" note="Each aim comes from the Society's registered memorandum.">
            <ul className="aims">
              {focusAreas.map((f) => (
                <li key={f.title}><h3>{f.title}</h3><p>{f.text}</p></li>
              ))}
            </ul>
            {workPhoto && (
              <figure className="reg__photo"><img src={workPhoto.src} alt={workPhoto.alt} loading="lazy" /></figure>
            )}
          </RegisterSection>

          <RegisterSection id="committee" title="Committee" note={`The governing body as filed with NGO Darpan in ${committeeFiled}.`}>
            <ul className="signatories">
              {committee.map((p) => (
                <li key={p.name}><span className="signatories__name">{p.name}</span><span className="signatories__role">{p.role}</span></li>
              ))}
            </ul>
            {committeePhoto && (
              <figure className="reg__photo"><img src={committeePhoto.src} alt={committeePhoto.alt} loading="lazy" /></figure>
            )}
          </RegisterSection>

          <RegisterSection id="membership" title="Membership">
            <dl className="entries record">
              <RegisterRow label="Who can join">{m.eligibility}</RegisterRow>
              <RegisterRow label="Category">{m.category}</RegisterRow>
              <RegisterRow label="Admission fee">{m.admissionFee}</RegisterRow>
              <RegisterRow label="Subscription">{m.subscription}</RegisterRow>
            </dl>
          </RegisterSection>

          <RegisterSection id="funds" title="How funds are used" note="Quoted from the Society's memorandum.">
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
