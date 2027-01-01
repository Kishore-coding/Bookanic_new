import Image from "next/image";
import type { ReactNode } from "react";
import { PlatformMark } from "@/components/ui/PlatformMark";
import { platforms } from "@/data/platforms";

/** Endless scrolling strip. The list is rendered twice so the loop has no gap. */
export function Ticker({ label, items, gold = false }: { label: string; items: ReactNode[]; gold?: boolean }) {
  const list = items.map((item, i) => <li key={i}>{item}</li>);
  return (
    <section className={`ticker${gold ? " marquee-dark" : ""}`} aria-label={label}>
      <div className="ticker-track">
        <ul className="ticker-list">{list}</ul>
        <ul className="ticker-list" aria-hidden="true">
          {list}
        </ul>
      </div>
    </section>
  );
}

export function SoftwareTicker() {
  return (
    <Ticker
      label="Accounting software we work in"
      items={platforms.map((p) =>
        p.wordmark ? (
          <Image key={p.name} className="max-w-none shrink-0" {...p.wordmark} alt={p.name} loading="eager" />
        ) : (
          <span key={p.name} className="tl">
            <PlatformMark platform={p} size="mini" />
            {p.name}
          </span>
        ),
      )}
    />
  );
}
