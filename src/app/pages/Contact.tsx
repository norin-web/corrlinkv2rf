import { Link } from "react-router";
import { ArrowUpRight } from "lucide-react";
import { site } from "../content/site";
import MailForm from "../components/MailForm";
import { Btn } from "../components/Btn";
import { Split } from "../components/Split";

export default function Contact() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__inner">
          <Split text={site.contact.title} as="h1" className="page-h1" />
          <p className="page-lead">{site.contact.lead}</p>
        </div>
      </section>

      <section className="contact-sec" aria-label="Contact options">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-cards">
              <div className="contact-info-card">
                <p className="contact-info-label">Support email</p>
                <a className="contact-info-email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>

              <div className="contact-info-card contact-info-card--sand">
                <h3>Frequently asked questions</h3>
                <p>
                  Read quick answers on message review, adding contacts, photos, and release
                  checklists.
                </p>
                <Link to="/support" className="inline-link">
                  <span>Read Support &amp; FAQ</span>
                  <ArrowUpRight size={17} />
                </Link>
              </div>

              <div className="contact-info-card contact-info-card--sky">
                <h3>Get CorrLink on iPhone</h3>
                <p>Download the app directly from the App Store.</p>
                <div className="contact-store-btn">
                  <Btn label="Download" href={site.app.url} variant="primary" apple />
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <MailForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
