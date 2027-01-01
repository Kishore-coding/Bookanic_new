"use client";

import { useState } from "react";
import { ClientMark } from "@/components/ui/ClientMark";
import type { Testimonial } from "@/data/testimonials";

/** Enough cards for one half of the loop to fill a wide screen. */
const MIN_CARDS = 6;

function Card({ t, copy }: { t: Testimonial; copy: boolean }) {
  return (
    <figure className={`tm-card${copy ? " copy" : ""}`} aria-hidden={copy || undefined}>
      <span className="tm-tag">{t.service}</span>
      <blockquote>{t.quote}</blockquote>
      <figcaption>
        <ClientMark name={t.name} />
        <span>
          <b>{t.name}</b>
          <small>{t.role}</small>
        </span>
      </figcaption>
    </figure>
  );
}

/** The cards are repeated to fill the row, then doubled so the loop has no gap. */
function Row({ items, reverse = false }: { items: Testimonial[]; reverse?: boolean }) {
  const repeats = 2 * Math.ceil(MIN_CARDS / items.length);
  return (
    <div className={`tm-row${reverse ? " reverse" : ""}`}>
      <div className="tm-track">
        {Array.from({ length: repeats }, (_, r) =>
          items.map((t, i) => <Card key={`${r}-${i}`} t={t} copy={r > 0} />),
        )}
      </div>
    </div>
  );
}

export function TestimonialWall({ items }: { items: Testimonial[] }) {
  const [paused, setPaused] = useState(false);
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)].filter((row) => row.length > 0);
  return (
    <div className={`mt-m${paused ? " tm-paused" : ""}`}>
      {rows.map((row, i) => (
        <Row key={i} items={row} reverse={i === 1} />
      ))}
      <div className="wrap tm-wall-control">
        <button type="button" className="btn btn-line" onClick={() => setPaused(!paused)}>
          {paused ? "Resume movement" : "Pause movement"}
        </button>
      </div>
    </div>
  );
}
