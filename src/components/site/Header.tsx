"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INDUSTRIES } from "@/lib/industries";
import { useTrade } from "@/lib/market";
import { NAV, SITE } from "@/lib/site";
import { Burger } from "./Icons";
import { Logo } from "./Logo";
import { TradePick } from "./TradeFields";

export function Header() {
  const path = usePathname();
  const { industry } = useTrade();
  const [openOn, setOpenOn] = useState<string | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  const drop = useRef<HTMLDivElement>(null);
  const onIndustry = INDUSTRIES.some((i) => path === `/${i.slug}`);
  const open = openOn === path; // changing page closes the menu
  const shut = () => setOpenOn(null);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented) { setOpenOn(null); button.current?.focus(); } };
    document.addEventListener("keydown", esc);
    return () => document.removeEventListener("keydown", esc);
  }, [open]);

  return (
    <header className="head on-blue">
      <a href="#main" className="skip">Skip to content</a>
      <div className="wrap head-row">
        <Link href="/" aria-label="Rebuilth, home" onClick={shut}><Logo /></Link>
        <nav className="head-nav" aria-label="Main">
          <button type="button" className="head-drop" popoverTarget="industries" aria-current={onIndustry ? "true" : undefined}>Your trade</button>
          {NAV.map((n) => <Link key={n.href} href={n.href} aria-current={path === n.href ? "page" : undefined}>{n.label}</Link>)}
        </nav>
        <Link href={path === "/book" ? "#time" : "/book"} className="btn btn-small head-cta" onClick={shut}>Book a call</Link>
        <button ref={button} type="button" className="head-menu" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpenOn(open ? null : path)}><Burger open={open} /></button>
      </div>
      <div id="industries" popover="auto" ref={drop} className="drop on-white">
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
          <div className="wrap">
            {NAV.map((n) => <Link key={n.href} href={n.href} onClick={shut}>{n.label}</Link>)}
            {SITE.phone && <a href={SITE.tel}>Call {SITE.phone}</a>}
            <div className="menu-trade"><p>See what we do for your trade</p><div className="pair"><TradePick label="Your trade" /><Link href={`/${industry.slug}`} className="btn" onClick={shut}>Open the page</Link></div></div>
          </div>
        </nav>
      )}
    </header>
  );
}
