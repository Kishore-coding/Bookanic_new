"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function countUp(el: HTMLElement) {
  const end = Number(el.dataset.count);
  const duration = 1300;
  let start: number | undefined;
  const step = (now: number) => {
    start ??= now;
    const p = Math.min((now - start) / duration, 1);
    el.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  el.textContent = "0";
  requestAnimationFrame(step);
}

/**
 * Drives the page-wide effects by class name, so the pages themselves can stay
 * server components: scroll reveals, count-ups, headline words, card tilt,
 * magnetic buttons, cursor spotlight and the scroll progress bar.
 */
export function Motion() {
  const pathname = usePathname();
  const bar = useRef<HTMLDivElement>(null);

  /* Scroll reveals, re-run for each page. */
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const once = (selector: string, options: IntersectionObserverInit, run: (el: HTMLElement) => void) => {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          io.unobserve(entry.target);
          run(entry.target as HTMLElement);
        }
      }, options);
      document.querySelectorAll(selector).forEach((el) => io.observe(el));
      return io;
    };
    const show = (el: HTMLElement) => el.classList.add("in");
    const onScreen = { threshold: 0.12, rootMargin: "0px 0px -40px 0px" };

    const observers = [
      once(".reveal, .reveal-l, .reveal-zoom", onScreen, show),
      once("[data-count]", onScreen, countUp),
      once(".wsplit", { threshold: 0.2 }, show),
    ];

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      const tilting = ".lift, .wing, .ind-card";
      document.querySelectorAll(tilting).forEach((el) => el.classList.add("tilt-on"));
      /* Once a card has finished revealing, drop its delay so tilting feels instant. */
      observers.push(once(tilting, {}, (el) => setTimeout(() => el.classList.add("settled"), 1100)));
    }
    return () => observers.forEach((io) => io.disconnect());
  }, [pathname]);

  /* Pointer effects, handled once for the whole document. */
  useEffect(() => {
    const move = !prefersReducedMotion() && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let card: HTMLElement | null = null;
    let button: HTMLElement | null = null;

    const swap = (previous: HTMLElement | null, next: HTMLElement | null) => {
      if (previous && previous !== next) previous.style.transform = "";
      return next;
    };
    const onMove = (e: PointerEvent) => {
      const target = e.target instanceof Element ? e.target : null;

      const spot = target?.closest(".has-spot");
      const light = spot?.querySelector<HTMLElement>(":scope > .spot-light");
      if (spot && light) {
        const r = spot.getBoundingClientRect();
        light.style.setProperty("--mx", `${e.clientX - r.left}px`);
        light.style.setProperty("--my", `${e.clientY - r.top}px`);
      }
      if (!move) return;

      card = swap(card, target?.closest<HTMLElement>(".tilt-on") ?? null);
      if (card) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${(-y * 9).toFixed(2)}deg) rotateY(${(x * 11).toFixed(2)}deg) translateY(-5px)`;
      }
      button = swap(button, target?.closest<HTMLElement>(".btn-gold, .btn-navy") ?? null);
      if (button) {
        const r = button.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.18;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        button.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }
    };
    const onLeave = () => {
      card = swap(card, null);
      button = swap(button, null);
    };
    document.addEventListener("pointermove", onMove);
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* Scroll progress bar. */
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      bar.current?.style.setProperty("--p", height > 0 ? (window.scrollY / height).toFixed(4) : "0");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return <div ref={bar} className="progress" aria-hidden="true" />;
}
