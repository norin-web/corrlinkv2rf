import { Link } from "react-router";
import { ArrowUp } from "lucide-react";
import { site } from "../content/site";
import { img } from "../utils/img";
import { Btn } from "./Btn";

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

  return (
    <footer className="footer-wrap">
      <div className="footer-card">
        <div className="footer-top">
          <div className="footer-brand-col">
            <Link to="/" className="nav-brand">
              <img src={img("/images/app-icon.png")} alt="" className="nav-brand__icon" />
              <span className="nav-brand__name">{site.brand}</span>
            </Link>
            <p className="footer-tagline">{site.tagline}</p>
            <div className="footer-cta-wrap">
              <Btn label="Download" href={site.app.url} variant="primary" apple />
            </div>
          </div>

          <div className="footer-cols">
            <div className="footer-col">
              <p className="footer-col__title">Product</p>
              <ul>
                {site.footer.product.map((item) => (
                  <li key={item.label}>
                    {"href" in item && item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {item.label}
                      </a>
                    ) : (
                      <Link to={item.to!}>{item.label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <p className="footer-col__title">Company</p>
              <ul>
                {site.footer.company.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <p className="footer-col__title">Help</p>
              <ul>
                {site.footer.help.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© {site.year} {site.brand}</p>
          <div className="footer-meta">
            <a className="footer-email" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button type="button" className="footer-top-btn" onClick={scrollTop}>
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
