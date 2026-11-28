// Scrolls smoothly to an element, through Lenis when smooth scrolling is running.
type LenisLike = { scrollTo: (target: HTMLElement, opts?: { offset?: number; duration?: number }) => void };

export function smoothScrollTo(el: HTMLElement | null, block: "start" | "center" = "start") {
  if (!el) return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lenis) {
    const offset = block === "center" ? -Math.max(0, (window.innerHeight - el.getBoundingClientRect().height) / 2) : 0;
    lenis.scrollTo(el, { offset, duration: 1.2 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block });
  }
}
