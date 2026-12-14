import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

export function AppleMark({ className = "apple-mark" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 17 20" fill="currentColor" aria-hidden="true">
      <path d="M13.97 10.61c-.02-2.12 1.73-3.14 1.81-3.19-.99-1.45-2.53-1.64-3.07-1.66-1.31-.13-2.55.77-3.22.77-.66 0-1.69-.75-2.77-.73-1.43.02-2.75.83-3.48 2.11-1.49 2.58-.38 6.4 1.07 8.49.71 1.03 1.55 2.18 2.66 2.14 1.07-.04 1.47-.69 2.76-.69 1.29 0 1.65.69 2.78.67 1.15-.02 1.88-1.04 2.58-2.07.81-1.19 1.15-2.34 1.17-2.4-.03-.01-2.26-.87-2.29-3.44zM11.86 4.18c.59-.71.99-1.7.88-2.68-.85.03-1.88.57-2.49 1.28-.55.63-1.03 1.64-.9 2.6.95.07 1.92-.48 2.51-1.2z" />
    </svg>
  );
}

interface BtnProps {
  label: string;
  href?: string;
  to?: string;
  variant?: "primary" | "secondary" | "dark";
  apple?: boolean;
  className?: string;
  onClick?: () => void;
}

export function Btn({
  label,
  href,
  to,
  variant = "primary",
  apple = false,
  className = "",
  onClick,
}: BtnProps) {
  const cls = `pill-btn pill-btn--${variant} ${apple ? "pill-btn--apple" : ""} ${className}`.trim();
  const content = (
    <>
      {apple && <AppleMark />}
      <span className="pill-btn__label">{label}</span>
      {!apple && (
        <span className="pill-btn__circle" aria-hidden="true">
          <ArrowRight size={15} strokeWidth={2.2} />
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        {content}
      </a>
    );
  }
  if (to) {
    return (
      <Link className={cls} to={to} onClick={onClick}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={cls} onClick={onClick}>
      {content}
    </button>
  );
}
