"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { nav, studio } from "@/lib/content";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  // While the phone menu is open the page behind it neither scrolls nor takes focus.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll<HTMLElement>("#main, .footer");
    const wide = window.matchMedia("(min-width: 1081px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    behind.forEach((el) => (el.inert = true));
    window.dispatchEvent(new CustomEvent("karw:lock", { detail: true }));
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      behind.forEach((el) => (el.inert = false));
      window.dispatchEvent(new CustomEvent("karw:lock", { detail: false }));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <>
      <header className="header" data-open={open}>
        <a className="header-logo" href="/#top" onClick={close}>
          <Logo />
        </a>
        <nav className="header-nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn header-cta" href="/#contact">
          Book a consultation
        </a>
        <button
          ref={toggle}
          type="button"
          className="header-toggle"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
          <i aria-hidden="true" />
        </button>
      </header>

      <div className="menu" id="menu" data-open={open}>
        <nav className="menu-links" aria-label="Menu">
          {nav.map((n, i) => (
            <a key={n.href} href={n.href} onClick={close} style={{ "--i": i } as CSSProperties}>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>
        <div className="menu-photo niche niche-arch" aria-hidden="true">
          <div>
            <Image src="/img/marpalli-arches.webp" alt="" fill quality={78} sizes="(max-width: 700px) 60vw, 420px" />
          </div>
        </div>
        <div className="menu-foot">
          <a className="btn btn-light" href="/#contact" onClick={close}>
            Book a consultation
          </a>
          <p>
            <a href={studio.phones[0].href}>Call {studio.phones[0].label}</a>
            <a href={`mailto:${studio.email}`}>Email us</a>
          </p>
          <p className="menu-social">
            {studio.social.map((s) => (
              <a key={s.href} href={s.href} target="_blank" rel="noopener">
                {s.label}
              </a>
            ))}
          </p>
        </div>
      </div>
    </>
  );
}
