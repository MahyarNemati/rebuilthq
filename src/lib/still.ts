"use client";

import { useEffect, useState, useSyncExternalStore, type RefObject } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const watch = (tell: () => void) => {
  const m = matchMedia(QUERY);
  m.addEventListener("change", tell);
  return () => m.removeEventListener("change", tell);
};

// True when nothing should move on its own: the visitor asked for less motion, or the page has not started yet.
export const useStill = () => useSyncExternalStore(watch, () => matchMedia(QUERY).matches, () => true);

// Whether an element is on screen. `once` keeps the answer at true after the first time.
export function useInView(ref: RefObject<HTMLElement | null>, threshold: number, once = false) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const eye = new IntersectionObserver((entries) => {
      const now = entries[entries.length - 1].isIntersecting;
      setSeen(now);
      if (now && once) eye.disconnect();
    }, { threshold });
    eye.observe(ref.current);
    return () => eye.disconnect();
  }, [ref, threshold, once]);
  return seen;
}
