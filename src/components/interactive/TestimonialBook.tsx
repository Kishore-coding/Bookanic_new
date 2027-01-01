"use client";

import { useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";
import { ClientMark } from "@/components/ui/ClientMark";
import type { Testimonial } from "@/data/testimonials";

const TURN_MS = 1100; // Matches the tm-turn animation.
const AUTOPLAY_MS = 6500;

const reducedMotion = "(prefers-reduced-motion: reduce)";
/** Matches the breakpoint where the two pages stack and there is no leaf to turn. */
const stacked = "(max-width: 760px)";

const subscribe = (onChange: () => void) => {
  const query = window.matchMedia(reducedMotion);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

const Who = ({ t }: { t: Testimonial }) => (
  <div className="tm-who">
    <ClientMark name={t.name} />
    <b>{t.name}</b>
    <small>{t.role}</small>
    <span className="tm-tag">{t.service}</span>
  </div>
);

const Quote = ({ t }: { t: Testimonial }) => <blockquote className="tm-quote">{t.quote}</blockquote>;

/** An open book of testimonials: who on the left page, their words on the right. */
export function TestimonialBook({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [turn, setTurn] = useState<{ from: number; back: boolean } | null>(null);
  const [choice, setChoice] = useState<boolean | null>(null);
  const calm = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(reducedMotion).matches,
    () => false,
  );
  const many = items.length > 1;
  const playing = many && (choice ?? !calm);

  const go = (step: 1 | -1) => {
    if (turn) return;
    if (!calm && !window.matchMedia(stacked).matches) setTurn({ from: index, back: step < 0 });
    setIndex((index + step + items.length) % items.length);
  };

  const autoplay = useEffectEvent(() => {
    if (!document.hidden) go(1);
  });
  /* Depends on index so that every page gets its full time, also after a click. */
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(autoplay, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [playing, index]);

  useEffect(() => {
    if (!turn) return;
    const timer = setTimeout(() => setTurn(null), TURN_MS);
    return () => clearTimeout(timer);
  }, [turn]);

  const current = items[index];
  const from = turn ? items[turn.from] : current;
  /* While a leaf turns, the page it has yet to cover still shows the old entry. */
  const left = turn && !turn.back ? from : current;
  const right = turn?.back ? from : current;

  return (
    <div className="tm-feature" role="group" aria-label="Featured testimonials">
      <div className="tm-book" aria-live={playing ? "off" : "polite"}>
        <div className="tm-cover" />
        <div className="tm-cover r" />
        <div className="tm-page l">
          <Who key={items.indexOf(left)} t={left} />
        </div>
        <div className="tm-page r">
          <Quote key={items.indexOf(right)} t={right} />
        </div>
        {turn && (
          <div className={`tm-leaf${turn.back ? " back" : ""}`} aria-hidden="true">
            <div className="tm-page r">
              <Quote t={turn.back ? current : from} />
            </div>
            <div className="tm-page l">
              <Who t={turn.back ? from : current} />
            </div>
          </div>
        )}
      </div>
      {many && (
        <div className="tm-controls">
          <button type="button" className="btn btn-ghost" onClick={() => go(-1)}>
            Previous
          </button>
          <span className="tm-count">
            {index + 1} of {items.length}
          </span>
          <button type="button" className="btn btn-ghost" onClick={() => go(1)}>
            Next
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setChoice(!playing)}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      )}
    </div>
  );
}
