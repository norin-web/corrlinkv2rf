import { site } from "../content/site";
import { img } from "../utils/img";
import { Btn } from "./Btn";
import { PhoneFrame } from "./PhoneFrame";

export function DownloadBanner() {
  return (
    <section className="dl-wrap" aria-labelledby="dl-heading">
      <div className="dl-card">
        <div className="dl-copy">
          <h2 id="dl-heading" className="dl-title">
            {site.download.title}
          </h2>
          <p className="dl-sub">{site.download.subtitle}</p>
          <div className="dl-actions">
            <Btn label={site.download.cta} href={site.app.url} variant="primary" apple />
          </div>
        </div>

        <div className="dl-qr">
          <img
            src={img("/images/qr-download.svg")}
            alt="QR code to download CorrLink on the App Store"
            width={132}
            height={132}
          />
          <span>{site.download.qrCaption}</span>
        </div>

        <div className="dl-phone-crop">
          <PhoneFrame src={site.download.screen} alt={site.download.alt} className="dl-phone" />
        </div>
      </div>
    </section>
  );
}
