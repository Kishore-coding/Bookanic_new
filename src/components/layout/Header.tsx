"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav, pages, site, type PageKey } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const link = (key: PageKey) => {
    const { path, label } = pages[key];
    const active = pathname.replace(/\/$/, "") === path.replace(/\/$/, "");
    return (
      <Link key={key} href={path} aria-current={active ? "page" : undefined} onClick={() => setOpen(false)}>
        {label}
      </Link>
    );
  };

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap hdr">
        <Link className="brand" href="/" aria-label={`${site.name} home`} onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt={`${site.name} – ${site.tagline}`} width={183} height={44} loading="eager" />
        </Link>
        <nav className="nav" aria-label="Main">
          {mainNav.map(link)}
        </nav>
        <div className="hdr-actions">
          <Link className="btn btn-gold hdr-cta" href={pages.contact.path} onClick={() => setOpen(false)}>
            Contact us
          </Link>
          <button
            ref={button}
            type="button"
            className="menu-btn"
            aria-expanded={open}
            aria-controls="mnav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <nav id="mnav" className="mnav" aria-label="Menu" hidden={!open}>
        {mainNav.map(link)}
        {link("contact")}
        <Link className="btn btn-gold" href={pages.contact.path} onClick={() => setOpen(false)}>
          Contact us
        </Link>
      </nav>
    </header>
  );
}
