import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { site } from "../content/site";
import { img } from "../utils/img";
import { Btn } from "../components/Btn";
import { PhoneFrame } from "../components/PhoneFrame";
import { FaqAccordion } from "../components/FaqAccordion";
import { DownloadBanner } from "../components/DownloadBanner";
import { Split } from "../components/Split";

export default function Home() {
  const [activeFeature, setActiveFeature] = useState(0);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const sync = () => {
      raf = 0;
      const els = blockRefs.current;
      if (!els.length) return;
      const mid = window.innerHeight * 0.45;
      let best = 0;
      let bestDist = Infinity;
      els.forEach((el, i) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const center = r.top + r.height * 0.5;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActiveFeature(best);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sync);
    };
    sync();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Split text={site.hero.headline} as="h1" className="hero-h1" />
          <p className="hero-sub">{site.hero.subtitle}</p>
          <div className="hero-actions">
            <Btn label={site.hero.primaryCta} href={site.app.url} variant="primary" apple />
            <Btn label={site.hero.secondaryCta} to="/app" variant="secondary" />
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-phones">
            <div className="hero-phone hero-phone--side">
              <PhoneFrame
                src={site.hero.screens[0].src}
                alt={site.hero.screens[0].alt}
                loading="eager"
              />
            </div>
            <div className="hero-phone hero-phone--center">
              <PhoneFrame
                src={site.hero.screens[1].src}
                alt={site.hero.screens[1].alt}
                loading="eager"
              />
            </div>
            <div className="hero-phone hero-phone--side">
              <PhoneFrame
                src={site.hero.screens[2].src}
                alt={site.hero.screens[2].alt}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="statement-sec" aria-label="Product summary">
        <div className="container">
          <div className="statement-inner">
            <p className="statement-text">{site.statement.text}</p>
            <div className="statement-cta">
              <Btn label="Download on the App Store" href={site.app.url} variant="dark" apple />
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="split-sec" aria-label="App features">
        <div className="container">
          <div className="split-layout">
            <div className="split-blocks">
              {site.featureSplit.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    blockRefs.current[idx] = el;
                  }}
                  className={`split-block ${activeFeature === idx ? "is-current" : ""}`}
                >
                  <span className={`split-tag ${activeFeature === idx ? "is-active" : ""}`}>
                    {item.label}
                  </span>
                  <h2 className="split-h2">{item.title}</h2>
                  <p className="split-body">{item.body}</p>
                  <ul className="check-list">
                    {item.bullets.map((b) => (
                      <li key={b}>
                        <span className="check-dot" aria-hidden="true">
                          <Check size={13} strokeWidth={2.6} />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="split-mobile-phone">
                    <PhoneFrame src={item.screen} alt={item.alt} />
                  </div>
                </div>
              ))}
            </div>

            <div className="split-pin-col">
              <div className="split-pin">
                <div className="split-pin-viewport">
                  <div
                    className="split-pin-track"
                    style={{ transform: `translateX(-${activeFeature * 100}%)` }}
                  >
                    {site.featureSplit.map((item) => (
                      <div key={item.id} className="split-pin-slide">
                        <PhoneFrame src={item.screen} alt={item.alt} className="split-pin-phone" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="spotlight-sec" aria-labelledby="spotlight-heading">
        <div className="container">
          <div className="spotlight-top">
            <div className="spotlight-copy-card">
              <h2 id="spotlight-heading" className="spotlight-h2">
                {site.spotlight.title}
              </h2>
              <p className="spotlight-body">{site.spotlight.body}</p>
              <Link to={site.spotlight.linkTo} className="inline-link">
                <span>{site.spotlight.linkLabel}</span>
                <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="spotlight-phone-card">
              <PhoneFrame
                src={site.spotlight.screen}
                alt={site.spotlight.alt}
                className="spotlight-phone"
              />
            </div>
          </div>

          <div className="spotlight-grid">
            {site.spotlight.cards.map((card) => (
              <div key={card.tag} className="part-card">
                <div className="part-card__media">
                  <img src={img(card.image)} alt={card.alt} decoding="async" />
                  <span className="part-card__chip">{card.tag}</span>
                </div>
                <div className="part-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="faq-sec" aria-labelledby="faq-heading">
        <div className="container">
          <div className="faq-grid">
            <div className="faq-side">
              <h2 id="faq-heading" className="faq-h2">
                Things people ask
              </h2>
              <p className="faq-sub">
                Clear answers about facility review, adding contacts, photos, and release
                checklists.
              </p>

              <div className="faq-help-card">
                <h3>Still have a question?</h3>
                <p>Send your question directly to our support email.</p>
                <div className="faq-help-actions">
                  <Btn label="Write to us" to="/contact" variant="dark" />
                </div>
              </div>
            </div>

            <div className="faq-main">
              <FaqAccordion items={site.faq} />
            </div>
          </div>
        </div>
      </section>

      <DownloadBanner />
    </>
  );
}
