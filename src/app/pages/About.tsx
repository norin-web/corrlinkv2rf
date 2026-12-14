import { site } from "../content/site";
import { PhoneFrame } from "../components/PhoneFrame";
import { DownloadBanner } from "../components/DownloadBanner";
import { Split } from "../components/Split";

export default function About() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__inner">
          <Split text={site.about.title} as="h1" className="page-h1" />
          <p className="page-lead">{site.about.lead}</p>
        </div>
      </section>

      <section className="about-feature-sec" aria-labelledby="about-callout-heading">
        <div className="container">
          <div className="about-feature-card">
            <div className="about-feature-copy">
              <h2 id="about-callout-heading" className="about-feature-h2">
                {site.about.calloutTitle}
              </h2>
              <p className="about-feature-body">{site.about.calloutBody}</p>
            </div>
            <div className="about-feature-phone">
              <PhoneFrame src={site.about.calloutScreen} alt={site.about.calloutAlt} />
            </div>
          </div>
        </div>
      </section>

      <section className="about-story-sec" aria-labelledby="about-story-heading">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-left">
              <h2 id="about-story-heading" className="about-story-h2">
                {site.about.storyTitle}
              </h2>
            </div>
            <div className="about-story-right">
              {site.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DownloadBanner />
    </>
  );
}
