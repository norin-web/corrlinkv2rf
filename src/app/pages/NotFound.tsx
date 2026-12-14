import { site } from "../content/site";
import { Btn } from "../components/Btn";

export default function NotFound() {
  return (
    <section className="page-head not-found">
      <div className="page-head__inner">
        <h1 className="page-h1">Page not found</h1>
        <p className="page-lead">
          We could not find that page. Return home or download CorrLink.
        </p>
        <div className="hero-actions">
          <Btn label="Back to Home" to="/" variant="dark" />
          <Btn label="Download" href={site.app.url} variant="secondary" apple />
        </div>
      </div>
    </section>
  );
}
