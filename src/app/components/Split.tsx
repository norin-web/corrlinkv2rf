import { Fragment } from "react";
import { useReveal } from "../utils/useReveal";

export function Split({
  text,
  as: Tag = "h1",
  className = "",
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
}) {
  const { ref, shown } = useReveal<HTMLHeadingElement>("-20px");
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="split-mask" aria-hidden="true">
            <span
              className="split-word"
              style={{
                transform: shown ? "translateY(0)" : "translateY(108%)",
                transitionDelay: `${i * 38}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
