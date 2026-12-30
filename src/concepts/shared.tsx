"use client";

import { createElement, useCallback, useRef, type ReactNode } from "react";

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

export const money = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;
