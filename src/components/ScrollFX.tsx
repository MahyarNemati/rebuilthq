"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * Page-wide motion. Everything is server rendered and readable without JavaScript;
 * these effects only run when the visitor allows motion.
 *
 *  Lenis                    weighted smooth scrolling for mouse and trackpad (touch stays native)
 *  [data-header]            hides while scrolling down, returns on the way up
 *  [data-progress]          gold reading progress bar
 *  [data-hero-title]        hero headline rises in line by line
 *  .h2                      section headlines rise in line by line as they enter
 *  [data-hero]              one-time entrance for the other hero lines
 *  [data-hero-mock]         hero site: entrance, then a slow parallax drift
 *  [data-hero-mouse]        hero site turns gently toward the pointer (wide screens)
 *  [data-reveal]            fade up once on entering the viewport
 *  [data-stagger]           reveal direct children one after another
 *  [data-clip]              opens from a smaller frame as it enters
 *  [data-draw]              line icons draw themselves
 *  [data-parallax="0.2"]    drift upward at the given rate while scrolling
 *  .practice-line           each practice brightens and slides in as it reaches the middle
 *  [data-marquee]           endless sideways rows that speed up with scroll
 *  [data-timeline]          process line draws with scroll, steps light up
 */
export default function ScrollFX() {
  useEffect(() => {
    const root = document.documentElement;
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      root.classList.add("fx");

      // ---- smooth scrolling ----
      const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 1, anchors: true, stopInertiaOnNavigate: true });
      const raf = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
      (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

      // ---- header and progress ----
      const header = document.querySelector<HTMLElement>("[data-header]");
      ScrollTrigger.create({
        start: 0, end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          header?.classList.toggle("is-scrolled", y > 8);
          header?.classList.toggle("is-hidden", self.direction === 1 && y > 420);
        },
      });
      gsap.fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });

      // ---- hero ----
      SplitText.create("[data-hero-title]", {
        type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.15, ease: "power4.out", stagger: 0.12, delay: 0.1 }),
      });
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero]", { y: 26, opacity: 0, duration: 1, stagger: 0.1 }, 0.35)
        .from("[data-hero-mock]", { y: 70, opacity: 0, duration: 1.3 }, 0.3);

      gsap.to("[data-hero-mock]", {
        yPercent: -6, ease: "none",
        scrollTrigger: { trigger: "[data-hero-section]", start: "top top", end: "bottom top", scrub: 0.8 },
      });

      // ---- headlines rise line by line ----
      gsap.utils.toArray<HTMLElement>(".h2").forEach((el) => {
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "split-line", autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, {
            yPercent: 108, duration: 1.1, ease: "power4.out", stagger: 0.1,
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
        });
      });

      // ---- reveals ----
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 34, opacity: 0, duration: 1.05, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 26, opacity: 0, duration: 0.85, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 85%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        gsap.fromTo(el,
          { clipPath: "inset(12% 7% 12% 7% round 10px)", scale: 0.96 },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)", scale: 1, duration: 1.4, ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
            onComplete: () => { gsap.set(el, { clearProps: "clipPath,scale" }); },
          });
      });

      gsap.utils.toArray<SVGSVGElement>("[data-draw]").forEach((svg) => {
        svg.querySelectorAll<SVGGeometryElement>("path, circle, rect").forEach((shape) => {
          const len = Math.ceil(shape.getTotalLength?.() ?? 0);
          if (!len) return;
          gsap.fromTo(shape, { strokeDasharray: len, strokeDashoffset: len }, {
            strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut",
            scrollTrigger: { trigger: svg, start: "top 90%", once: true },
          });
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const rate = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(el, { yPercent: rate * 60 }, {
          yPercent: -rate * 60, ease: "none",
          scrollTrigger: { trigger: el.closest("section, footer") ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });

      // ---- practice list ----
      gsap.utils.toArray<HTMLElement>(".practice-line").forEach((line) => {
        gsap.fromTo(line, { opacity: 0.14, x: 40 }, {
          opacity: 1, x: 0, ease: "none",
          scrollTrigger: { trigger: line, start: "top 82%", end: "top 50%", scrub: 0.4 },
        });
      });

      // ---- languages: endless rows that speed up with scroll ----
      const rows = gsap.utils.toArray<HTMLElement>("[data-marquee]");
      const loops = rows.map((row) => row.dataset.marquee === "right"
        ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration: 46, ease: "none", repeat: -1 })
        : gsap.fromTo(row, { xPercent: 0 }, { xPercent: -50, duration: 40, ease: "none", repeat: -1 }));
      if (rows[0]) {
        ScrollTrigger.create({
          trigger: rows[0].closest("section") ?? rows[0], start: "top bottom", end: "bottom top",
          onToggle: (self) => loops.forEach((l) => (self.isActive ? l.play() : l.pause())),
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 220, 7);
            loops.forEach((l) => {
              gsap.to(l, { timeScale: boost, duration: 0.2, overwrite: true, onComplete: () => { gsap.to(l, { timeScale: 1, duration: 1.2, ease: "power2.out" }); } });
            });
          },
        });
      }

      // ---- process timeline ----
      const timeline = document.querySelector<HTMLElement>("[data-timeline]");
      if (timeline) {
        gsap.fromTo(timeline.querySelector(".timeline-fill"), { scaleY: 0 }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 65%", end: "bottom 65%", scrub: 0.5 },
        });
        timeline.querySelectorAll<HTMLElement>(".timeline-step").forEach((step) => {
          ScrollTrigger.create({ trigger: step, start: "top 65%", toggleClass: { targets: step, className: "is-active" } });
        });
      }

      return () => {
        gsap.ticker.remove(raf);
        lenis.destroy();
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
        root.classList.remove("fx");
      };
    });

    // Wide screens: the hero site starts slightly turned, settles flat as you scroll,
    // and leans gently toward the pointer.
    mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".hero-tilt", { rotateY: -11, rotateX: 5, transformPerspective: 1800 }, {
        rotateY: 0, rotateX: 0, ease: "none",
        scrollTrigger: { trigger: "[data-hero-section]", start: "top top", end: "70% top", scrub: 0.8 },
      });

      const hero = document.querySelector<HTMLElement>("[data-hero-section]");
      const target = document.querySelector<HTMLElement>("[data-hero-mouse]");
      if (!hero || !target || !window.matchMedia("(hover: hover)").matches) return;
      gsap.set(target, { transformPerspective: 1600 });
      const rx = gsap.quickTo(target, "rotationX", { duration: 0.9, ease: "power3.out" });
      const ry = gsap.quickTo(target, "rotationY", { duration: 0.9, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = target.getBoundingClientRect();
        ry(((e.clientX - (r.left + r.width / 2)) / window.innerWidth) * 9);
        rx(-((e.clientY - (r.top + r.height / 2)) / window.innerHeight) * 7);
      };
      const leave = () => { rx(0); ry(0); };
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", leave);
      return () => { hero.removeEventListener("pointermove", move); hero.removeEventListener("pointerleave", leave); };
    });

    // Without motion, show the finished state.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      document.querySelectorAll(".timeline-step").forEach((s) => s.classList.add("is-active"));
    });

    // Web fonts change line heights; re-measure trigger positions once they load.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => mm.revert();
  }, []);

  return null;
}
