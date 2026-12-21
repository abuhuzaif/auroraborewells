import HeroArt from '@/components/HeroArt';
import QuoteForm from '@/components/QuoteForm';
import Reviews from '@/components/Reviews';
import PwaClient from '@/components/PwaClient';
import LangSwitch from '@/components/LangSwitch';
import { SITE, ICONS, TAG_ICONS, SERVICES, SIZES, waLink, SOCIAL, SOCIAL_ICONS } from '@/lib/site';
import { DICT, type Lang } from '@/lib/i18n';

const tel = `tel:+${SITE.phone}`;

export default function Home({ lang }: { lang: Lang }) {
  const t = DICT[lang];
  return (
    <>
      <header>
        <div className="wrap">
          <a className="logo" href={lang === 'te' ? '/te' : '/'} aria-label="Aurora Borewells home">
            <span className="lmini" aria-hidden="true"><HeroArt alt="" mini /></span>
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
          <a className="hmini" href="#quote" aria-label={t.nav.quote} tabIndex={-1}>
            <HeroArt alt="" mini />
          </a>
          <nav aria-label="Main">
            <a href="#services">{t.nav.services}</a>
            <a href="#sizes">{t.nav.sizes}</a>
            <a href="#process">{t.nav.process}</a>
            <a href="#reviews">{t.nav.reviews}</a>
            <a href="#quote">{t.nav.quote}</a>
            <a href="#contact">{t.nav.contact}</a>
          </nav>
          <LangSwitch href={t.switchHref} label={t.switchLabel} lang={t.htmlLang} />
          <a className="btn bn hcall" href={tel}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg> <span>{t.callNow}</span></a>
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
              <h1>{t.h1a}<span>{t.h1b}</span></h1>
              <p>{t.heroP}</p>
              <p className="direct">{t.direct}</p>
              <div className="cta">
                <a className="btn bn" href={tel}><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" /></svg> {t.call} {SITE.phoneDisplay}</a>
                <a className="btn bwo" href={waLink()} target="_blank" rel="noopener"><svg width="22" height="22" viewBox="0 0 24 24" fill="#1fa855" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" /></svg> {t.whatsapp}</a>
              </div>
              <div className="chips">
                {t.chips.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>
            <div className="art">
              <HeroArt alt={t.heroAlt} />
            </div>
          </div>
        </section>

        <section className="trust" aria-label={t.trust.aria}>
          <div className="wrap">
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2l3 6.6 7 .7-5.3 4.7 1.6 7L12 17.3 5.7 21l1.6-7L2 9.3l7-.7z" /></svg>
              <div><b>{SITE.rating} ★</b><span>{t.trust.ratings}</span></div>
            </div>
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /><path d="M7 14h2M11 14h2M15 14h2M7 17h2M11 17h2" strokeLinecap="round" /></svg>
              <div><b>{SITE.years} {t.trust.yrs}</b><span>{t.trust.inDrilling}</span></div>
            </div>
            <div className="ti">
              <svg width="38" height="36" viewBox="0 0 26 24" fill="#fff" aria-hidden="true"><circle cx="13" cy="7" r="3.5" /><circle cx="5" cy="9" r="2.6" /><circle cx="21" cy="9" r="2.6" /><path d="M7 20a6 6 0 0 1 12 0zM0 20a5 5 0 0 1 6-4.6A7.6 7.6 0 0 0 5.4 20zM26 20a5 5 0 0 0-6-4.6 7.6 7.6 0 0 1 .6 4.6z" /></svg>
              <div><b>{t.trust.direct}</b><span>{t.trust.noAgents}</span></div>
            </div>
            <div className="ti">
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" strokeLinecap="round" /></svg>
              <div><b className="hrs">{SITE.hoursShort}</b><span>{t.trust.hours}</span></div>
            </div>
          </div>
        </section>

        <section className="band services" id="services">
          <div className="wrap">
            <h2 className="ul">{t.servicesH}</h2>
            <p className="lead">{t.servicesLead}</p>
            <div className="grid4">
              {SERVICES.map((s, i) => (
                <article className="svc" key={s.ic}>
                  <div className="ic" dangerouslySetInnerHTML={{ __html: ICONS[s.ic] }} />
                  <h3>{t.services[i].t}</h3>
                  <span className="dia">{t.diaLabel} {s.dia}</span>
                  <p>{t.services[i].d}</p>
                  <span className="tag"><span dangerouslySetInnerHTML={{ __html: TAG_ICONS[s.ti] }} />{t.services[i].tag}</span>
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
            <h2 className="ul">{t.sizesH}</h2>
            <p className="lead">{t.sizesLead}</p>
            <div className="cmp">
              {SIZES.map((z, i) => (
                <div className={`sz${z.wide ? ' wide' : ''}`} key={z.h}>
                  <h3>{t.sizes[i].h}</h3>
                  <p className="sub">{t.sizes[i].sub}</p>
                  {z.bars.map(([label, pct], j) => (
                    <div className="bar" key={label}>
                      <span>{t.bars[j]}</span>
                      <span className="track"><i style={{ width: `${pct}%` }} /></span>
                    </div>
                  ))}
                  <ul>{t.sizes[i].pts.map((p) => <li key={p}>{p}</li>)}</ul>
                </div>
              ))}
            </div>
            <p className="note">{t.sizesNote}</p>
          </div>
        </section>

        <section className="band" id="process">
          <div className="wrap">
            <h2 className="ul">{t.processH}</h2>
            <p className="lead">{t.processLead}</p>
            <div className="steps">
              {t.steps.map(([h, d]) => <div className="st" key={h}><h3>{h}</h3><p>{d}</p></div>)}
            </div>
            <div className="why">
              {t.why.map(([h, d]) => <div key={h}><h3>{h}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>

        <Reviews lang={lang} />

        <section className="band qt" id="quote">
          <div className="wrap">
            <div id="contact">
              <h2>{t.quoteH}</h2>
              <p className="lead">{t.quoteLead}</p>
              <a className="big" href={tel}>{SITE.phoneDisplay}</a>
              <p className="ci">{SITE.address} · <a href={SITE.mapUrl} target="_blank" rel="noopener">{t.map}</a></p>
              <p className="ci">{t.serving} · {t.open} {SITE.hours}</p>
            </div>
            <QuoteForm lang={lang} />
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span>
            <b>{SITE.fullName}</b> · auroraborewells.in · Serilingampally, Hyderabad · © {new Date().getFullYear()}
            <br />
            Mail ID : <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </span>
          <span className="social">
            {SOCIAL.filter((x) => x.url).map((x) => (
              <a
                key={x.name}
                href={x.url}
                target="_blank"
                rel="noopener"
                aria-label={`Aurora Borewells on ${x.name}`}
                title={x.name}
                className={`so so-${x.name.toLowerCase()}`}
                dangerouslySetInnerHTML={{ __html: SOCIAL_ICONS[x.name] }}
              />
            ))}
          </span>
          <span>Website by MOA Apps Developer&apos;s</span>
        </div>
      </footer>

      <PwaClient lang={lang} />
      <a className="fab" href={waLink()} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" />
        </svg>
      </a>
    </>
  );
}
