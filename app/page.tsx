import Image from 'next/image';
import QuoteForm from '@/components/QuoteForm';
import PwaClient from '@/components/PwaClient';
import { SITE, ICONS, TAG_ICONS, SERVICES, SIZES, STEPS, WHY, waLink } from '@/lib/site';

const tel = `tel:+${SITE.phone}`;

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <a className="logo" href="#top" aria-label="Aurora Borewells home">
            <svg width="34" height="42" viewBox="0 0 34 42" aria-hidden="true">
              <defs><linearGradient id="ld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b8af0" /><stop offset="1" stopColor="#0a2a5e" /></linearGradient></defs>
              <path d="M17 1C12 10 3 18 3 27a14 14 0 0 0 28 0C31 18 22 10 17 1z" fill="url(#ld)" />
              <path d="M10 28a7 7 0 0 0 7 7" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" />
            </svg>
            <span className="lt">
              <b>Aurora <span>Borewells</span></b>
              <svg width="150" height="10" viewBox="0 0 150 10" aria-hidden="true"><path d="M2 8C40 1 100 1 148 6" stroke="#1463d6" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
            </span>
          </a>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#sizes">Drilling Dia</a>
            <a href="#process">How we work</a>
            <a href="#quote">Free quote</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="btn bn" href={tel}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg> Call now</a>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <svg className="wave" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M600 40C470 110 420 230 250 300H600z" fill="#1463d6" opacity=".9" />
            <path d="M600 120C520 170 480 250 380 300H600z" fill="#2b8af0" opacity=".9" />
          </svg>
          <div className="wrap">
            <div>
              <h1>Borewell drilling in Hyderabad, <span>done right.</span></h1>
              <p>
                Aurora Borewells drills new borewells and rebores old borewells for homes, apartments and commercial
                sites – including Robo rigs that work in tight spaces and under a roof. Talk to us directly, no agents.
              </p>
              <p className="direct">Direct to Aurora Borewells</p>
              <div className="cta">
                <a className="btn bn" href={tel}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg> Call {SITE.phoneDisplay}</a>
                <a className="btn bwo" href={waLink()} target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="#1fa855" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" /></svg> WhatsApp us</a>
              </div>
              <div className="chips">
                <span>Robo drilling 6.5&quot;</span><span>4.5&quot; under roof</span><span>6.5&quot; drilling</span><span>Old bore rebore</span>
              </div>
            </div>
            <div className="art">
              <Image
                src="/hero.webp"
                alt="Aurora borewell drilling truck boring through top soil, murrum and hard rock to groundwater, with Charminar in Hyderabad behind"
                width={617}
                height={422}
                priority
                sizes="(max-width: 860px) 100vw, 620px"
              />
            </div>
          </div>
        </section>

        <section className="trust" aria-label="Why customers trust us">
          <div className="wrap">
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2l3 6.6 7 .7-5.3 4.7 1.6 7L12 17.3 5.7 21l1.6-7L2 9.3l7-.7z" /></svg>
              <div><b>{SITE.rating} ★</b><span>{SITE.ratingCount} ratings on Justdial</span></div>
            </div>
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2" strokeLinecap="round" /></svg>
              <div><b>{SITE.years} yrs</b><span>in borewell drilling</span></div>
            </div>
            <div className="ti">
              <svg width="38" height="36" viewBox="0 0 26 24" fill="#fff" aria-hidden="true"><circle cx="13" cy="7" r="3.5" /><circle cx="5" cy="9" r="2.6" /><circle cx="21" cy="9" r="2.6" /><path d="M7 20a6 6 0 0 1 12 0zM0 20a5 5 0 0 1 6-4.6A7.6 7.6 0 0 0 5.4 20zM26 20a5 5 0 0 0-6-4.6 7.6 7.6 0 0 1 .6 4.6z" /></svg>
              <div><b>Direct</b><span>to customer, no agents</span></div>
            </div>
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>
              <div><b>{SITE.openTill}</b><span>open till late</span></div>
            </div>
          </div>
        </section>

        <section className="band services" id="services">
          <div className="wrap">
            <h2 className="ul">Our drilling services</h2>
            <p className="lead">One team, our own rigs. Tell us your site and water needs, and we&apos;ll suggest the right size and machine.</p>
            <div className="grid4">
              {SERVICES.map((s) => (
                <article className="svc" key={s.t}>
                  <div className="ic" dangerouslySetInnerHTML={{ __html: ICONS[s.ic] }} />
                  <h3>{s.t}</h3>
                  <span className="dia">Drilling Dia: {s.dia}</span>
                  <p>{s.d}</p>
                  <span className="tag"><span dangerouslySetInnerHTML={{ __html: TAG_ICONS[s.ti] }} />{s.tag}</span>
                </article>
              ))}
            </div>
          </div>
          <svg className="bwave" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 60C360 10 720 100 1100 40C1260 15 1380 30 1440 20V90H0z" fill="#2b8af0" opacity=".55" />
            <path d="M0 80C400 40 760 100 1120 60C1280 42 1390 52 1440 46V90H0z" fill="#071d42" />
          </svg>
        </section>

        <section className="band sizes" id="sizes">
          <div className="wrap">
            <h2 className="ul">Drilling Dia: 4.5&quot; or 6.5&quot;?</h2>
            <p className="lead">Drilling Dia is the diameter of the bore. A bigger bore fits a bigger pump and casing, so it suits larger water needs.</p>
            <div className="cmp">
              {SIZES.map((z) => (
                <div className={`sz${z.wide ? ' wide' : ''}`} key={z.h}>
                  <h3>{z.h}</h3>
                  <p className="sub">{z.sub}</p>
                  {z.bars.map(([label, pct]) => (
                    <div className="bar" key={label}>
                      <span>{label}</span>
                      <span className="track"><i style={{ width: `${pct}%` }} /></span>
                    </div>
                  ))}
                  <ul>{z.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className="note">Bars show a general comparison only. Final size, depth and price depend on your site – we confirm these after a visit.</p>
          </div>
        </section>

        <section className="band" id="process">
          <div className="wrap">
            <h2 className="ul">How we work</h2>
            <p className="lead">From your first call to running water, in four steps.</p>
            <div className="steps">
              {STEPS.map(([t, d]) => <div className="st" key={t}><h3>{t}</h3><p>{d}</p></div>)}
            </div>
            <div className="why">
              {WHY.map(([t, d]) => <div key={t}><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <section className="band qt" id="quote">
          <div className="wrap">
            <div id="contact">
              <h2>Get a free quote</h2>
              <p className="lead">Fill the form and it opens WhatsApp with your details ready to send. Or call us directly.</p>
              <a className="big" href={tel}>{SITE.phoneDisplay}</a>
              <p className="ci">{SITE.address} · <a href={SITE.mapUrl} target="_blank" rel="noopener">Map</a></p>
              <p className="ci">Serving all of Hyderabad · Open till {SITE.openTill}</p>
            </div>
            <QuoteForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span><b>{SITE.fullName}</b> · auroraborewells.in · Serilingampally, Hyderabad · © {new Date().getFullYear()}</span>
          <span>Website by MOA Apps Developer&apos;s</span>
        </div>
      </footer>

      <PwaClient />
      <a className="fab" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" />
        </svg>
      </a>
    </>
  );
}
