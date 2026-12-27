import type { CSSProperties } from "react";

/** Typed helper for setting CSS custom properties in a style prop. */
export const vars = (v: Record<`--${string}`, string | number>) => v as CSSProperties;

/** Staggers a reveal animation: item `i`, `step` seconds apart. */
export const delay = (i: number, step = 0.08) => vars({ "--d": `${(i * step).toFixed(2)}s` });

export const pad2 = (n: number) => String(n).padStart(2, "0");
