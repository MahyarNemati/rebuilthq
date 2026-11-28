"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Logo, LogoMark } from "./Logo";
import { smoothScrollTo } from "@/lib/scroll";

const LINKS = [
  { href: "#included", label: "What's included" },
  { href: "#process", label: "Process" },
  { href: "#faq", label: "Questions" },
  { href: "#audit", label: "Free website audit" },
];

type LenisLike = { stop: () => void; start: () => void };
const lenis = () => (window as unknown as { __lenis?: LenisLike }).__lenis;

/** Menu button and full screen menu for phones and tablets. */
export function MobileMenu({ email }: { email: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const openBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  // Close first, then scroll once the page is scrollable again.
  const go = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setOpen(false);
    setTimeout(() => {
      lenis()?.start();
      const el = href === "#top" ? document.body : document.querySelector<HTMLElement>(href);
      smoothScrollTo(el, "start");
    }, 60);
  };

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    if (open) { lenis()?.stop(); closeBtn.current?.focus(); } else { lenis()?.start(); }
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && open) { setOpen(false); openBtn.current?.focus(); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // The menu lives on <body>: the header's blur and slide would otherwise trap a fixed overlay inside it.
  const overlay = (
    <div id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className={`mobile-menu lg:hidden ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="wrap h-[76px] flex items-center justify-between">
        <a href="#top" tabIndex={open ? 0 : -1} onClick={(e) => go(e, "#top")} aria-label="Rebuilth for Lawyers, back to top"><Logo light /></a>
        <button ref={closeBtn} type="button" tabIndex={open ? 0 : -1} onClick={() => { setOpen(false); openBtn.current?.focus(); }} aria-label="Close menu" className="w-11 h-11 -mr-2 flex items-center justify-center">
          <span className="menu-icon is-open is-light" aria-hidden="true"><span /><span /></span>
        </button>
      </div>
      <div className="wrap flex-1 flex flex-col pt-10 pb-10">
        <nav aria-label="Mobile" className="flex flex-col">
          {LINKS.map((l, i) => (
            <a key={l.href} href={l.href} tabIndex={open ? 0 : -1} onClick={(e) => go(e, l.href)}
              className="menu-link py-3 border-b border-white/10 text-[clamp(2rem,8.5vw,3rem)] leading-[1.15] text-white" style={{ fontFamily: "var(--font-display)", transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="menu-link mt-auto pt-10 space-y-5" style={{ transitionDelay: open ? "380ms" : "0ms" }}>
          <a href="#consult" tabIndex={open ? 0 : -1} onClick={(e) => go(e, "#consult")} className="btn btn-brass w-full">Request a free consultation</a>
          <a href={`mailto:${email}`} tabIndex={open ? 0 : -1} className="flex items-center gap-3 text-[17px] text-white/65">
            <LogoMark tone="onDark" size={26} /> {email}
          </a>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={openBtn}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label="Open menu"
        className="lg:hidden w-11 h-11 -mr-2 flex items-center justify-center"
      >
        <span className="menu-icon" aria-hidden="true"><span /><span /></span>
      </button>
      {mounted && createPortal(overlay, document.body)}
    </>
  );
}

/** Call to action pinned to the bottom of the screen on phones, once the hero is passed.
 *  Steps aside while the audit or the consultation form is on screen. */
export function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector("[data-hero-section]");
    const blockers = ["#audit", "#consult", "footer"].map((s) => document.querySelector(s)).filter(Boolean) as Element[];
    let pastHero = false;
    const blocked = new Set<Element>();
    const update = () => setShow(pastHero && blocked.size === 0);

    const heroObs = new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; update(); });
    const blockObs = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? blocked.add(e.target) : blocked.delete(e.target)));
      update();
    }, { rootMargin: "0px 0px -20% 0px" });
    if (hero) heroObs.observe(hero);
    blockers.forEach((b) => blockObs.observe(b));
    return () => { heroObs.disconnect(); blockObs.disconnect(); };
  }, []);

  return (
    <div className={`mobile-cta lg:hidden ${show ? "is-shown" : ""}`} aria-hidden={!show}>
      <a href="#consult" tabIndex={show ? 0 : -1} className="btn btn-brass flex-1 !py-[15px]">Free consultation</a>
      <a href="#audit" tabIndex={show ? 0 : -1} className="btn btn-ghost-light !py-[15px] !px-5">Audit my site</a>
    </div>
  );
}
