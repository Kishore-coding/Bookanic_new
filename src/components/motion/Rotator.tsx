"use client";

import { useEffect, useState } from "react";

/** Flips through words every 2.3 seconds. Decorative: give screen readers a fixed text beside it. */
export function Rotator({ words }: { words: string[] }) {
  const [{ current, previous }, setState] = useState({ current: 0, previous: -1 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      if (document.hidden) return;
      setState((s) => ({ current: (s.current + 1) % words.length, previous: s.current }));
    }, 2300);
    return () => clearInterval(timer);
  }, [words.length]);

  return (
    <span className="rotator" aria-hidden="true">
      {words.map((word, i) => (
        <span
          key={word}
          className={`rot-word${i === 0 ? " first" : ""}${i === current ? " on" : i === previous ? " out" : ""}`}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
