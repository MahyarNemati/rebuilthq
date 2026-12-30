"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { NAV } from "@/lib/site";
import { Logo } from "./Logo";

export function Header() {
  const path = usePathname();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const onIndustry = INDUSTRIES.some((i) => path === `/${i.slug}`);
  const open = openOn === path; // changing page closes the menu

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenOn(null); button.current?.focus(); } };
    document.addEventListener("keydown", esc);
    document.documentElement.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.documentElement.style.overflow = ""; };
  }, [open]);

  return (
    <header className="head">
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap head-row">
        <Link href="/" aria-label="Rebuilth, home"><Logo /></Link>
        <nav className="head-nav" aria-label="Main">
          <button type="button" className="head-drop" popoverTarget="industries" aria-current={onIndustry ? "true" : undefined}>Industries</button>
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <Link href="/book" className="btn btn-small head-cta">Book a call</Link>
        <button ref={button} className="head-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpenOn(open ? null : path)}>{open ? "Close" : "Menu"}</button>
      </div>
      <div id="industries" popover="auto" ref={drop} className="drop">
        <div className="wrap">
          <ul className="index">
            {INDUSTRIES.map((i) => (
              <li key={i.key}>
                <Link href={`/${i.slug}`} onClick={() => drop.current?.hidePopover()}><span className="index-name">{i.name}</span><span className="index-line">{i.line}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      {open && (
        <nav id="menu" className="menu" aria-label="Menu">
          {NAV.map((n) => <Link key={n.href} href={n.href} className="menu-big" onClick={() => setOpenOn(null)}>{n.label}</Link>)}
          <ul>{INDUSTRIES.map((i) => <li key={i.key}><Link href={`/${i.slug}`} onClick={() => setOpenOn(null)}>{i.name}</Link></li>)}</ul>
          <Link href="/book" className="btn" onClick={() => setOpenOn(null)}>Book a call</Link>
        </nav>
      )}
    </header>
  );
}
