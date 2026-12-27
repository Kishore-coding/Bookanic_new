"use client";

import { useEffect, useRef } from "react";

const GLYPHS = ["₹", "$", "£", "€", "%", "+", "✓", "0", "1", "2", "3", "5", "7", "9", "∑"];

type Particle = {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
  glyph: string;
  sway: number;
  gold: boolean;
};

/** Finance symbols floating up behind a dark section. Fills its parent and pauses off screen. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const font = getComputedStyle(document.documentElement).getPropertyValue("--font-montserrat") || "sans-serif";
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];
    let running = false;
    let frame = 0;

    const create = (anywhere: boolean): Particle => ({
      x: Math.random() * width,
      y: anywhere ? Math.random() * height : height + 30,
      size: 10 + Math.random() * 20,
      speed: 0.18 + Math.random() * 0.5,
      alpha: 0.07 + Math.random() * 0.2,
      glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      sway: Math.random() * 6.28,
      gold: Math.random() < 0.45,
    });
    const resize = () => {
      const r = host.getBoundingClientRect();
      width = r.width;
      height = r.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(50, Math.round(width / 28));
      particles = Array.from({ length: count }, () => create(true));
    };
    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p, i) => {
        p.y -= p.speed;
        p.sway += 0.012;
        if (p.y < -30) {
          particles[i] = create(false);
          return;
        }
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.gold ? "#D8A120" : "#FFFFFF";
        ctx.font = `700 ${p.size}px ${font}`;
        ctx.fillText(p.glyph, p.x + Math.sin(p.sway) * 16, p.y);
      });
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return stop();
      if (running) return;
      running = true;
      resize();
      frame = requestAnimationFrame(tick);
    });
    const onResize = () => {
      if (running) resize();
    };
    io.observe(host);
    window.addEventListener("resize", onResize);
    return () => {
      stop();
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={ref} className="fx-canvas" aria-hidden="true" />;
}
