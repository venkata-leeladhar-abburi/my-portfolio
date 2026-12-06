import { Fragment, type CSSProperties, type ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** "x" slides letters in from the right, "y" rises them from below */
  mode?: "x" | "y";
  delay?: number;
  stagger?: number;
  style?: CSSProperties;
};

/** Letter-by-letter reveal. Animates when an observer adds `.in` (see Reveals). */
export default function SplitText({ text, as: Tag = "span", className = "", mode = "y", delay = 0, stagger = 0.03, style }: Props) {
  let i = 0;
  const words = text.split(" ");
  return (
    <Tag
      className={`split split-${mode} ${className}`}
      data-reveal=""
      style={{ ...style, "--d": `${delay}s`, "--s": `${stagger}s` } as CSSProperties}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, wi) => (
          <Fragment key={wi}>
            <span className="w">
              {[...w].map((ch) => (
                <span className="ch" key={i} style={{ "--i": i++ } as CSSProperties}>
                  {ch}
                </span>
              ))}
            </span>
            {wi < words.length - 1 ? " " : null}
          </Fragment>
        ))}
      </span>
    </Tag>
  );
}
