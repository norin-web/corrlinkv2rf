import { img } from "../utils/img";

export function PhoneFrame({
  src,
  alt,
  className = "",
  loading = "lazy",
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
}) {
  return (
    <div className={`phone-bezel ${className}`.trim()}>
      <div className="phone-screen">
        <span className="phone-island" aria-hidden="true" />
        <img src={img(src)} alt={alt} loading={loading} decoding="async" />
      </div>
    </div>
  );
}
