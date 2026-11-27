import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { LogoMark } from "@/components/Logo";
import { Icon } from "@/components/Icon";
import { committee, focusAreas, principles, site } from "@/lib/site";

export default function Home() {
  const r = site.registration;
  const c = site.contact;
  const m = site.membership;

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
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div>
              <p className="eyebrow">Registered society · Hyderabad · Since 2023</p>
              <h1>Serving our neighbourhood, together.</h1>
              <p className="lead">{site.tagline}</p>
              <div className="hero-actions">
                <a className="btn" href="#work">See our work <Icon name="arrow" size={18} /></a>
                <a className="btn btn-ghost" href="#contact">Contact us</a>
              </div>
              <ul className="hero-facts" aria-label="Registration details">
                <li><span>Regd. No.</span>{r.number}</li>
                <li><span>NGO Darpan</span>{r.darpanId}</li>
                <li><span>Office</span>Tolichowki</li>
              </ul>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="hero-circle">
                <LogoMark size={220} />
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container two-col">
            <div>
              <p className="eyebrow">About us</p>
              <h2>Rooted in Tolichowki.</h2>
            </div>
            <div className="prose">
              <p>
                {site.name} was founded in Tolichowki by people who wanted to give back to the
                community around them. The Society was registered on {r.date} under the {r.act},
                with its office at Owaisi Colony, MD Lines Road.
              </p>
              <p>
                Our work rests on a few simple aims: to keep our members united, to educate poor and
                needy people as true citizens, and to solve problems in our community on social grounds.
              </p>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="section section-mint">
          <div className="container">
            <p className="eyebrow">Our work</p>
            <h2>Where we focus</h2>
            <div className="cards">
              {focusAreas.map((f) => (
                <article key={f.title} className="card">
                  <span className="card-icon"><Icon name={f.icon} size={24} /></span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Principles */}
        <section className="section">
          <div className="container two-col">
            <div>
              <p className="eyebrow">How we work</p>
              <h2>Our commitments</h2>
              <p className="muted">Written into the Society’s registered memorandum and rules.</p>
            </div>
            <ul className="checklist">
              {principles.map((p) => (
                <li key={p}><span className="check"><Icon name="check" size={16} /></span>{p}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Committee */}
        <section id="committee" className="section section-mint">
          <div className="container">
            <p className="eyebrow">Governing body</p>
            <h2>Executive committee</h2>
            <div className="people">
              {committee.map((p) => (
                <div key={p.name} className="person">
                  <span className="avatar" aria-hidden="true">
                    {p.name.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}
                  </span>
                  <div>
                    <p className="person-name">{p.name}</p>
                    <p className="person-role">{p.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Membership */}
        <section id="membership" className="section">
          <div className="container two-col">
            <div>
              <p className="eyebrow">Membership</p>
              <h2>Joining and contributing</h2>
              <p className="muted">
                The Society is supported only by its members and their families. We do not collect
                donations from the public.
              </p>
            </div>
            <div className="member-box">
              <dl className="facts">
                <div><dt>Who can join</dt><dd>{m.eligibility}</dd></div>
                <div><dt>Category</dt><dd>{m.category}</dd></div>
                <div><dt>Admission fee</dt><dd>{m.admissionFee}</dd></div>
                <div><dt>Subscription</dt><dd>{m.subscription}</dd></div>
              </dl>
              <p className="note">
                Members contribute by bank transfer to the Society’s account and receive a numbered
                receipt. Please ask the Treasurer for account details.
              </p>
            </div>
          </div>
        </section>

        {/* Transparency */}
        <section className="section section-teal">
          <div className="container trust">
            <div className="trust-seal" aria-hidden="true">
              <img src="/seal.svg" alt="" width={150} height={150} />
            </div>
            <div>
              <p className="eyebrow eyebrow-light">Registration</p>
              <h2>Registered and accountable</h2>
              <dl className="facts facts-light">
                <div><dt>Registered name</dt><dd>{site.registeredName}</dd></div>
                <div><dt>Registration</dt><dd>No. {r.number}, {r.date}</dd></div>
                <div><dt>Act</dt><dd>{r.act}</dd></div>
                <div><dt>NGO Darpan ID</dt><dd>{r.darpanId}</dd></div>
              </dl>
              <a className="btn btn-gold" href={site.darpanHref} target="_blank" rel="noopener noreferrer">
                <Icon name="shield" size={18} /> Check on NGO Darpan
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="container">
            <p className="eyebrow">Contact</p>
            <h2>Visit or get in touch</h2>
            <div className="contact-grid">
              <a className="contact-card" href={c.phoneHref}>
                <Icon name="phone" /><span><b>Call</b>{c.phone}</span>
              </a>
              <a className="contact-card" href={c.whatsappHref} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" /><span><b>WhatsApp</b>Message us</span>
              </a>
              <a className="contact-card" href={`mailto:${c.email}`}>
                <Icon name="mail" /><span><b>Email</b>{c.email}</span>
              </a>
              <a className="contact-card" href={c.mapsHref} target="_blank" rel="noopener noreferrer">
                <Icon name="pin" /><span><b>Office</b>{c.addressLines[2]}, Tolichowki</span>
              </a>
            </div>
            <address className="address">
              {c.addressLines.map((l) => <span key={l}>{l}</span>)}
            </address>
          </div>
        </section>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
