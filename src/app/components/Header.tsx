import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { site } from "../content/site";
import { img } from "../utils/img";
import { Btn } from "./Btn";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const html = document.documentElement;
    if (open) html.classList.add("nav-locked");
    else html.classList.remove("nav-locked");
    return () => html.classList.remove("nav-locked");
  }, [open]);

  return (
    <header className="nav-wrap">
      <div className={`nav-pill ${open ? "is-open" : ""}`}>
        <div className="nav-row">
          <Link to="/" className="nav-brand" aria-label={site.brand}>
            <img src={img("/images/app-icon.png")} alt="" className="nav-brand__icon" />
            <span className="nav-brand__name">{site.brand}</span>
          </Link>

          <nav className="nav-links" aria-label="Main navigation">
            {site.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <Btn label="Download" href={site.app.url} variant="primary" apple className="nav-cta" />
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>

        <div id="mobile-nav-panel" className="nav-drawer" hidden={!open}>
          <nav className="nav-drawer__links" aria-label="Mobile navigation">
            {site.nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav-drawer__link ${isActive ? "is-active" : ""}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <Btn
            label="Download on the App Store"
            href={site.app.url}
            variant="primary"
            apple
            className="nav-drawer__cta"
          />
        </div>
      </div>
    </header>
  );
}
