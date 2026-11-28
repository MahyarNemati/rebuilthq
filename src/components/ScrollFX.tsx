"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Page-wide scroll choreography. Everything is server rendered and readable
 * without JavaScript; these effects only run when the visitor allows motion.
 *
 *  [data-hero]              one-time entrance for hero lines
 *  [data-hero-mock]         hero devices: entrance, then a slow parallax drift
 *  [data-reveal]            fade up once on entering the viewport
 *  [data-stagger]           reveal direct children one after another
 *  [data-parallax="0.2"]    drift upward at the given rate while scrolling
 *  .practice-line           each practice brightens as it reaches the middle of the screen
 *  [data-marquee="left"]    a row that slides sideways with scroll
 *  [data-timeline]          process line draws with scroll, steps activate
 */
export default function ScrollFX() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-hero]", { y: 28, opacity: 0, duration: 0.95, stagger: 0.1 })
        .from("[data-hero-mock]", { y: 60, opacity: 0, duration: 1.2 }, 0.25);

      gsap.to("[data-hero-mock]", {
        yPercent: -6, ease: "none",
        scrollTrigger: { trigger: "[data-hero-section]", start: "top top", end: "bottom top", scrub: 0.8 },
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, { y: 30, opacity: 0, duration: 0.95, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 86%", once: true } });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.from(group.children, {
          y: 24, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.08,
          scrollTrigger: { trigger: group, start: "top 84%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const rate = Number(el.dataset.parallax) || 0.15;
        gsap.fromTo(el, { yPercent: rate * 60 }, {
          yPercent: -rate * 60, ease: "none",
          scrollTrigger: { trigger: el.closest("section") ?? el, start: "top bottom", end: "bottom top", scrub: 0.6 },
        });
      });

      gsap.utils.toArray<HTMLElement>(".practice-line").forEach((line) => {
        gsap.fromTo(line, { opacity: 0.16 }, {
          opacity: 1, ease: "none",
          scrollTrigger: { trigger: line, start: "top 78%", end: "top 48%", scrub: true },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-marquee]").forEach((row) => {
        const dir = row.dataset.marquee === "right" ? 1 : -1;
        gsap.fromTo(row, { xPercent: dir === -1 ? 0 : -25 }, {
          xPercent: dir === -1 ? -25 : 0, ease: "none",
          scrollTrigger: { trigger: row.closest("section") ?? row, start: "top bottom", end: "bottom top", scrub: 0.5 },
        });
      });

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
    });

    // Wide screens: the hero site starts slightly turned toward the reader and settles flat as you scroll.
    mm.add("(min-width: 1280px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(".hero-tilt", { rotateY: -11, rotateX: 5 }, {
        rotateY: 0, rotateX: 0, ease: "none",
        scrollTrigger: { trigger: "[data-hero-section]", start: "top top", end: "70% top", scrub: 0.8 },
      });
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
