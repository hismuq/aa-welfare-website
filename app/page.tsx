import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { committee, focusAreas, principles, site } from "@/lib/site";
import { photo } from "@/lib/photos";

const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
);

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
      addressLocality: "Hyderabad",
      postalCode: "500008",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <Header />
      <main id="top">
        <section className="hero hero--statement" data-enter aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text hero__in">
            <div>
              <h1 id="hero-h">Welfare society for Tolichowki, Hyderabad</h1>
              <p className="hero__lead">
                Members of {site.name} run education, elder care and community work from Owaisi Colony.
                Office bearers are unpaid, and the Society takes no public donations.
              </p>
              <div className="btn-row">
                <a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}{arrow}</a>
                <a className="btn btn--secondary" href="#work">See our work</a>
              </div>
            </div>
            <dl className="hero__facts">
              <div><dt>Registered</dt><dd>{r.date}</dd></div>
              <div><dt>Regd. No.</dt><dd>{r.number}</dd></div>
              <div><dt>NGO Darpan ID</dt><dd>{r.darpanId}</dd></div>
              <div><dt>Admission fee</dt><dd>{m.admissionFee}</dd></div>
            </dl>
          </div></div>
        </section>

        <section className="section statement" id="about" data-moment="word-highlight" aria-label="About us">
          <div className="wrap">
            <p className="t-label">About us</p>
            <p className="mo-wh__text">
              Neighbours in Tolichowki founded the Society in 2023 to keep its members united, help poor and
              needy people get an education and solve problems in the community <strong>on social grounds</strong>.
            </p>
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className={workPhoto ? "span-5 stack-4" : "span-12 stack-4"}>
                <div className="section-head">
                  <h2 id="work-h">Education, elder care and welfare services</h2>
                  <p>Each one comes from the aims the Society registered in its memorandum.</p>
                </div>
                <ul className="rows">
                  {focusAreas.map((f) => (
                    <li key={f.title}><span className="rows__name">{f.title}</span><p>{f.text}</p></li>
                  ))}
                </ul>
              </div>
              {workPhoto && (
                <div className="frame frame--photo span-6 start-7">
                  <img className="frame__img" src={workPhoto.src} alt={workPhoto.alt} loading="lazy" data-source="client" data-subject="the Society's work" />
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section" id="committee" aria-labelledby="committee-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="committee-h">The team that runs the Society</h2>
              <p>The executive committee as filed with NGO Darpan in November 2023. Office bearers are not paid from Society funds.</p>
            </div>
            <div className="grid grid--top">
              <div className="span-5">
                <ul className="rows">
                  {committee.map((p) => (
                    <li key={p.name}><span className="rows__name">{p.name}</span><span className="rows__value">{p.role}</span></li>
                  ))}
                </ul>
              </div>
              {committeePhoto ? (
                <div className="frame frame--photo span-6 start-7">
                  <img className="frame__img" src={committeePhoto.src} alt={committeePhoto.alt} loading="lazy" data-source="client" data-subject="the committee" />
                </div>
              ) : (
                <div className="seal span-6 start-7">
                  <img src="/seal.svg" alt={`Seal of ${site.name}`} width={480} height={480} />
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="section ground-surface" id="membership" aria-labelledby="membership-h" style={{ "--hm": 2 } as React.CSSProperties}>
          <div className="wrap">
            <div className="section-head">
              <h2 id="membership-h">Membership, funds and registration</h2>
              <p>The Society is funded only by its members and their families. It does not collect donations from the public.</p>
            </div>
            <div className="grid grid--top">
              <div className="span-4 stack-4">
                <p className="t-label">Joining</p>
                <ul className="rows">
                  <li><span className="rows__name">Who can join</span><span className="rows__value">{m.eligibility}</span></li>
                  <li><span className="rows__name">Category</span><span className="rows__value">{m.category}</span></li>
                  <li><span className="rows__name">Admission fee</span><span className="rows__value">{m.admissionFee}</span></li>
                  <li><span className="rows__name">Subscription</span><span className="rows__value">{m.subscription}</span></li>
                </ul>
                <p>Members pay by bank transfer and get a numbered receipt from the Treasurer.</p>
              </div>
              <div className="span-4 stack-4">
                <p className="t-label">How funds are handled</p>
                <ul className="rows">
                  {principles.map((p) => (<li key={p}><span className="rows__name">{p}</span></li>))}
                </ul>
              </div>
              <div className="span-4 stack-4" id="registration">
                <p className="t-label">Registration</p>
                <ul className="rows">
                  <li><span className="rows__name">Regd. No.</span><span className="rows__value">{r.number}</span></li>
                  <li><span className="rows__name">Registered on</span><span className="rows__value">{r.date}</span></li>
                  <li><span className="rows__name">Act</span><span className="rows__value">Telangana, 2001</span></li>
                  <li><span className="rows__name">NGO Darpan ID</span><span className="rows__value">{r.darpanId}</span></li>
                </ul>
                <div className="btn-row"><a className="btn btn--secondary" href={site.darpanHref} target="_blank" rel="noopener noreferrer">Check on NGO Darpan</a></div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <nav className="actionbar" aria-label="Quick actions">
        <a className="btn btn--primary" href={c.whatsappHref}>{site.mainAction}</a>
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
