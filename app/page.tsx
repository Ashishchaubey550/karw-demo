import Image from "next/image";
import Compare from "@/components/Compare";
import Enquiry from "@/components/Enquiry";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Header from "@/components/Header";
import Motion from "@/components/Motion";
import { faqs, materials, projects, reviews, services, steps, studio, team } from "@/lib/content";

const { nvt, marpalli, stepping, prestige, modern } = projects;

export default function Home() {
  return (
    <>
      <link rel="preload" href="/img/plaster-height.png" as="image" />
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />

        <section className="projects" id="projects" aria-label="Projects">
          <div className="track-view">
            <div className="track">
              <h2 className="projects-title">Every project carves its own story</h2>

              <article className="panel panel-nvt">
                <div className="panel-text">
                  <h3>{nvt.name}</h3>
                  <p className="meta">{nvt.meta}</p>
                  <p>{nvt.text}</p>
                  <a className="link" href={`/projects/${nvt.slug}`}>See the full project</a>
                </div>
                <Gallery project={nvt} className="shot shot-main">
                  <Image src="/img/nvt-living.webp" alt="Living area with tan leather sofas beside a glass staircase" fill quality={78} sizes="(max-width: 860px) 100vw, 64vw" />
                </Gallery>
                <Gallery project={nvt} className="shot shot-side">
                  <Image src="/img/nvt-console.webp" alt="Walnut console against a diamond-cut mirror" fill quality={78} sizes="(max-width: 860px) 100vw, 34vw" />
                </Gallery>
              </article>

              <article className="panel panel-marpalli">
                <Gallery project={marpalli} className="shot">
                  <Image src="/img/marpalli-arches.webp" alt="Office waiting area with green sofas and three arched timber screens" fill quality={78} sizes="(max-width: 860px) 110vw, 76vw" />
                </Gallery>
                <div className="panel-text">
                  <h3>{marpalli.name}</h3>
                  <p className="meta">{marpalli.meta}</p>
                  <p>{marpalli.text}</p>
                  <ul className="materials" aria-label="Material palette">
                    {materials.map((m) => (
                      <li key={m.name}>
                        <span style={{ background: m.tone }} />
                        {m.name}
                      </li>
                    ))}
                  </ul>
                  <a className="link" href={`/projects/${marpalli.slug}`}>See the full project</a>
                </div>
              </article>

              {[stepping, prestige, modern].map((p) => (
                <article key={p.id} className={`panel panel-${p.id}`}>
                  <Gallery project={p} className="shot">
                    <Image src={p.shots[0].src} alt={`${p.shots[0].caption}, ${p.name}`} fill quality={78} sizes="(max-width: 860px) 100vw, 64vw" />
                  </Gallery>
                  <div className="panel-text">
                    <h3>{p.name}</h3>
                    <p className="meta">{p.meta}</p>
                    <p>{p.text}</p>
                    <a className="link" href={`/projects/${p.slug}`}>See the full project</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="services plaster" id="services">
          <div className="wrap">
            <h2 data-lines>One studio, from the layout to the last lamp</h2>
            <div className="svc">
              <div className="svc-side" aria-hidden="true">
                <div className="svc-stage niche" data-active="0">
                  <div>
                    {services.map((sv) => (
                      <Image key={sv.name} src={sv.img} alt="" fill quality={78} sizes="44vw" />
                    ))}
                  </div>
                </div>
              </div>
              <ul>
                {services.map((sv) => (
                  <li key={sv.name} className="svc-item">
                    <div className={`niche niche-${sv.shape}`}>
                      <div>
                        <Image src={sv.img} alt={sv.alt} fill quality={78} sizes="(max-width: 860px) 94vw, 40vw" />
                      </div>
                    </div>
                    <div>
                      <h3>{sv.name}</h3>
                      <p>{sv.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="process" id="process">
          <div className="process-pin">
            <div className="process-view">
              <div className="process-text">
                <h2 data-lines>From first drawing to handover</h2>
                <ol className="steps">
                  {steps.map((st) => (
                    <li key={st.name}>
                      <h3>{st.name}</h3>
                      <p>{st.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
              <Compare />
            </div>
          </div>
          <div className="wrap">
            <div className="time">
              <h3>How long it takes</h3>
              <dl>
                <div>
                  <dt>Apartments</dt>
                  <dd><span style={{ width: "66.6%" }}>3 to 4 months</span></dd>
                </div>
                <div>
                  <dt>Villas and independent homes</dt>
                  <dd><span style={{ width: "100%" }}>4 to 6 months</span></dd>
                </div>
              </dl>
              <p>Typical timelines. You get a detailed one during the design phase.</p>
            </div>
          </div>
        </section>

        <section className="studio" id="studio">
          <div className="studio-photo">
            <Image src="/img/founders.webp" alt="KARW Studio founders Aayushi Sarin and Waseem Marpalli" fill quality={78} sizes="(max-width: 860px) 100vw, 45vw" />
          </div>
          <div className="studio-text">
            <h2 data-lines>Trained in Florence, at work in Bengaluru</h2>
            <p data-words>
              Aayushi Sarin and Waseem Marpalli both completed their Master’s in Interior Design in
              Florence, Italy. They started KARW to bring two creative visions into one design
              philosophy: spaces that balance beauty with everyday use.
            </p>
            <p data-words>
              The name says how they work. Every interior is sculpted to the personality, comfort
              and aspirations of the people who will live in it.
            </p>
            <dl>
              {team.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}</dt>
                  <dd>{m.role}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="reviews" id="reviews">
          <div className="wrap reviews-grid">
            <div className="rating">
              <h2 data-lines>What clients say</h2>
              <p>
                <strong>{reviews.rating}</strong>
                out of 5 on Google
              </p>
            </div>
            <blockquote className="review-lead">
              <p data-words>{reviews.lead.text}</p>
              <cite>{reviews.lead.by}</cite>
            </blockquote>
            {reviews.more.map((r) => (
              <blockquote key={r.by}>
                <p>{r.text}</p>
                <cite>{r.by}</cite>
              </blockquote>
            ))}
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="wrap faq-grid">
            <div>
              <h2 data-lines>Frequently asked questions</h2>
              <aside className="handbook">
                <Image src="/img/handbook.webp" alt="Cover of the Design with Intention handbook" width={661} height={932} quality={78} sizes="150px" />
                <div>
                  <h3>Design with Intention</h3>
                  <p>Our client handbook on design styles, materials and their pros and cons. Launching soon.</p>
                  <a className="link" href={studio.handbook} target="_blank" rel="noreferrer">Preview the handbook</a>
                </div>
              </aside>
            </div>
            <div className="faq-list">
              {faqs.map((f, i) => (
                <details key={f.q} name="faq" open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap contact-grid">
            <div>
              <h2 data-lines>Tell us about your space</h2>
              <ul className="contact-list">
                {studio.phones.map((p) => (
                  <li key={p.href}><a href={p.href}>{p.label}</a></li>
                ))}
                <li><a href={`mailto:${studio.email}`}>{studio.email}</a></li>
              </ul>
              <p>Based in Bengaluru, with select projects across India.</p>
              <a className="link" href={studio.map} target="_blank" rel="noreferrer">Find the studio on Google Maps</a>
            </div>
            <Enquiry />
          </div>
        </section>
      </main>

      <Footer />
      <Motion />
    </>
  );
}
