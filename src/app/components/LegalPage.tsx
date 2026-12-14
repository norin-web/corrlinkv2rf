import { Link } from "react-router";
import { LegalDocument } from "../content/legal";
import { site } from "../content/site";
import { Btn } from "./Btn";

export default function LegalPage({
  doc,
  otherTo,
  otherLabel,
}: {
  doc: LegalDocument;
  otherTo: string;
  otherLabel: string;
}) {
  return (
    <article className="legal-shell">
      <div className="legal-inner">
        <div className="legal-head">
          <h1 className="legal-title">{doc.title}</h1>
          <p className="legal-lead">{doc.summary}</p>
        </div>

        <div className="legal-body">
          {doc.sections.map((section) => (
            <section key={section.heading} className="legal-sec">
              <h2>{section.heading}</h2>
              {section.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
              <p>
                {doc.contactNote}{" "}
                <a className="inline-email" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                .
              </p>
            </section>
          ))}
        </div>

        <div className="legal-foot">
          <Link to={otherTo} className="text-link">
            Read {otherLabel}
          </Link>
          <Btn label="Download CorrLink" href={site.app.url} variant="secondary" apple />
        </div>
      </div>
    </article>
  );
}
