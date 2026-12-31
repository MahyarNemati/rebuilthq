"use client";

import { createElement, useCallback, useRef, type ReactNode } from "react";
import c from "./shared.module.css";

// `full` is true only on the full screen page, where the concept owns the document outline.
// Inside a frame on our own pages its headings become plain text, so they do not mix with ours.
export type ConceptProps = { name: string; full?: boolean };

export function Head({ full, level, className, children }: { full?: boolean; level: 1 | 2 | 3; className?: string; children: ReactNode }) {
  return createElement(full ? `h${level}` : "p", { className }, children);
}

// Scrolls to a section inside the frame the concept is shown in, without moving the page around it.
export function useJump() {
  const root = useRef<HTMLDivElement>(null);
  const jump = useCallback((section: string) => {
    const target = root.current?.querySelector<HTMLElement>(`[data-sec="${section}"]`);
    if (!target) return;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = smooth ? "smooth" : "auto";
    const frame = root.current?.closest<HTMLElement>("[data-scroller]");
    if (frame) frame.scrollTo({ top: target.getBoundingClientRect().top - frame.getBoundingClientRect().top + frame.scrollTop, behavior });
    else target.scrollIntoView({ behavior });
  }, []);
  return { root, jump };
}

// A request nobody can answer isn't a request, so every "send" asks how to reach the person first.
export function Reach({ button, className, onSend }: { button: string; className: string; onSend: () => void }) {
  return (
    <form className={c.reach} onSubmit={(e) => { e.preventDefault(); onSend(); }}>
      <label>Your phone number<input type="tel" inputMode="tel" required pattern="[0-9 ()+.\-]{7,}" title="A phone number with at least seven digits" autoComplete="off" /></label>
      <button className={className}>{button}</button>
    </form>
  );
}

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
