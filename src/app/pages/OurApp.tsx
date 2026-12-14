import { useState } from "react";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import { site } from "../content/site";
import { Btn } from "../components/Btn";
import { PhoneFrame } from "../components/PhoneFrame";
import { DownloadBanner } from "../components/DownloadBanner";
import { Split } from "../components/Split";

export default function OurApp() {
  const [active, setActive] = useState(0);
  const screens = site.appScreens;
  const current = screens[active];

  const step = (delta: number) =>
    setActive((prev) => (prev + delta + screens.length) % screens.length);

  return (
    <>
      <section className="page-head">
        <div className="page-head__inner">
          <Split text="Inside CorrLink" as="h1" className="page-h1" />
          <p className="page-lead">
            Four focused tabs built around real correctional messaging workflows: messages,
            countdown, contacts, and settings.
          </p>
          <div className="hero-actions">
            <Btn label="Download on the App Store" href={site.app.url} variant="primary" apple />
          </div>
        </div>
      </section>

      <section className="app-showcase-sec" aria-label="App screen walkthrough">
        <div className="container">
          <div className="app-tabs" role="tablist" aria-label="App screens">
            {screens.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active === idx}
                className={`app-tab ${active === idx ? "is-active" : ""}`}
                onClick={() => setActive(idx)}
              >
                {item.tab}
              </button>
            ))}
          </div>

          <div className="app-stage-card">
            <div className="app-stage-copy">
              <span className="app-stage-pill">{current.tab}</span>
              <h2 className="app-stage-h2">{current.title}</h2>
              <p className="app-stage-body">{current.body}</p>
              <ul className="check-list">
                {current.points.map((pt) => (
                  <li key={pt}>
                    <span className="check-dot" aria-hidden="true">
                      <Check size={13} strokeWidth={2.6} />
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="slider-controls">
                <button
                  type="button"
                  className="circle-ctrl"
                  aria-label="Previous screen"
                  onClick={() => step(-1)}
                >
                  <ChevronLeft size={18} />
                </button>
                <span className="slider-count">
                  {active + 1} / {screens.length}
                </span>
                <button
                  type="button"
                  className="circle-ctrl"
                  aria-label="Next screen"
                  onClick={() => step(1)}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>

            <div className="app-stage-viewport">
              <div
                className="app-stage-track"
                style={{ transform: `translateX(-${active * 100}%)` }}
              >
                {screens.map((item) => (
                  <div key={item.id} className="app-stage-slide">
                    <PhoneFrame src={item.screen} alt={item.alt} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="app-settings-sec" aria-labelledby="settings-heading">
        <div className="container">
          <div className="section-head">
            <h2 id="settings-heading" className="section-h2">
              Settings and built-in help
            </h2>
            <p className="section-sub">
              Manage alerts, language, support, and legal documents without leaving the app.
            </p>
          </div>

          <div className="settings-grid">
            {site.appSettings.map((item, idx) => (
              <div
                key={item.title}
                className={`settings-card settings-card--${idx === 0 ? "sky" : idx === 1 ? "sand" : "mist"}`}
              >
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DownloadBanner />
    </>
  );
}
