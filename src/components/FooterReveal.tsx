"use client";

import { useEffect } from "react";

/**
 * Pins the footer to the bottom of the screen and lets the page slide up over it.
 * Only on screens tall and wide enough to hold the whole footer; elsewhere it
 * stays an ordinary footer so nothing is ever cut off.
 */
export default function FooterReveal() {
  useEffect(() => {
    const footer = document.querySelector("footer") as HTMLElement | null;
    const main = document.querySelector("main") as HTMLElement | null;
    if (!footer || !main) return;
    const root = document.documentElement;

    const apply = () => {
      root.classList.remove("footer-fixed");
      main.style.marginBottom = "";
      const h = footer.offsetHeight;
      const fits = window.innerWidth >= 768 && h <= window.innerHeight - 96;
      if (!fits) return;
      main.style.marginBottom = `${h}px`;
      root.classList.add("footer-fixed");
    };

    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(footer);
    window.addEventListener("resize", apply);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", apply);
      root.classList.remove("footer-fixed");
      main.style.marginBottom = "";
    };
  }, []);

  return null;
}
