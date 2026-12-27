import { Fragment } from "react";
import { vars } from "@/lib/css";

/**
 * A heading whose words slide in one after another (Motion adds the class that
 * starts it). The words are in the static HTML, so search engines see plain text.
 */
export function SplitHeading({
  as: Tag = "h2",
  text,
  accent,
  className = "h2",
}: {
  as?: "h1" | "h2";
  text: string;
  /** Gold words at the end of the heading. */
  accent?: string;
  className?: string;
}) {
  const plain = text.split(" ");
  const words = accent ? [...plain, ...accent.split(" ")] : plain;
  return (
    <Tag className={`wsplit ${className}`}>
      {words.map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={i < plain.length ? "w" : "w gold"}>
            <span style={vars({ "--wi": i })}>{word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
