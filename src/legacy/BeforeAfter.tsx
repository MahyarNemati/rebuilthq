"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SiteMock, { OldSiteMock } from "./SiteMock";

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    label: "Before",
    title: "A website that loses clients",
    body: "Outdated, hard to read on a phone, and unclear about what you do and where you practice. Many firms have no website at all, only a directory listing.",
  },
  {
    label: "After",
    title: "A website built for your firm",
    body: "Clear pages for each practice area, a design that works on every phone, and a way to reach you at any hour. Written for your clients and approved by you before it goes live.",
  },
  {
    label: "Then",
    title: "Found wherever clients look",
    body: "Your Google Business Profile, legal directories and AI assistants all point back to your new site, so the clients searching for you find you first.",
  },
];

const BADGES = [
  { title: "Google Business Profile", note: "Set up and verified", pos: "left-[-6%] top-[14%]" },
  { title: "Legal directories", note: "Avvo, Justia and Apple Maps", pos: "right-[-5%] top-[42%]" },
  { title: "Ready for AI search", note: "Clear to ChatGPT and Gemini", pos: "left-[4%] bottom-[-7%]" },
];

function Badge({ title, note, className = "" }: { title: string; note: string; className?: string }) {
  return (
    <div className={`bg-white px-4 py-3 flex items-center gap-3 shadow-[0_22px_44px_-20px_rgba(0,0,0,0.45)] ${className}`} style={{ borderRadius: 4 }}>
      <span className="w-7 h-7 rounded-full bg-[var(--ink)] flex items-center justify-center flex-shrink-0">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--brass-light)" strokeWidth="3" aria-hidden="true"><path d="M20 6L9 17l-5-5" /></svg>
      </span>
      <span>
        <span className="block text-[15px] font-semibold text-[var(--ink)] leading-tight">{title}</span>
        <span className="block text-[13.5px] text-[var(--muted)]">{note}</span>
      </span>
    </div>
  );
}

export default function BeforeAfter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)", () => {
      const after = section.querySelector<HTMLElement>("[data-after]");
      const edge = section.querySelector<HTMLElement>("[data-edge]");
      const badges = gsap.utils.toArray<HTMLElement>("[data-badge]", section);

      gsap.set(after, { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(edge, { left: "100%", opacity: 1 });
      gsap.set(badges, { opacity: 0, y: 24 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=220%",
          pin: true,
          scrub: 0.6,
          onUpdate: (self) => setActive(self.progress < 0.3 ? 0 : self.progress < 0.68 ? 1 : 2),
        },
      });
      tl.to({}, { duration: 0.35 })
        .to(after, { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, "wipe")
        .to(edge, { left: "0%", duration: 1 }, "wipe")
        .to(edge, { opacity: 0, duration: 0.15 })
        .to(badges, { opacity: 1, y: 0, duration: 0.5, stagger: 0.25, ease: "power2.out" }, "+=0.15")
        .to({}, { duration: 0.3 });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="difference" className="relative bg-[var(--stone)] pin:h-screen pin:overflow-hidden">
      <div className="wrap h-full grid grid-cols-1 pin:grid-cols-[0.8fr_1.2fr] gap-12 pin:gap-16 items-center py-24 pin:py-0">
        {/* narrative */}
        <div>
          <h2 className="h2 pin:!text-[clamp(2.2rem,3.2vw,3.4rem)] mb-8 3xl:mb-12">See the difference a proper website makes.</h2>
          <ol className="space-y-6 3xl:space-y-9">
            {STEPS.map((s, i) => (
              <li key={s.label} className={`pin:transition-opacity pin:duration-500 ${i === active ? "pin:opacity-100" : "pin:opacity-30"}`}>
                <p className="kicker text-[var(--brass)] mb-1">{s.label}</p>
                <h3 className="h3 mb-2">{s.title}</h3>
                <p className="body-lg pin:!text-[17.5px] 3xl:!text-[1.28rem] measure">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* visual: desktop = layered wipe, mobile = stacked */}
        <div className="relative">
          <div className="hidden pin:block relative">
            <div className="absolute inset-0"><OldSiteMock /></div>
            <div data-after className="relative z-10"><SiteMock /></div>
            <div data-edge className="absolute top-0 bottom-0 z-20 w-[2px] bg-[var(--brass)] opacity-0 pointer-events-none" aria-hidden="true" />
            {BADGES.map((b) => (
              <div key={b.title} data-badge className={`absolute z-30 ${b.pos}`}><Badge title={b.title} note={b.note} /></div>
            ))}
          </div>

          <div className="pin:hidden space-y-8 max-w-3xl">
            <div>
              <p className="text-[14px] font-semibold text-[var(--muted)] mb-3">Before</p>
              <OldSiteMock />
            </div>
            <div>
              <p className="text-[14px] font-semibold text-[var(--muted)] mb-3">After</p>
              <SiteMock />
            </div>
            <div className="space-y-3">
              {BADGES.map((b) => (<Badge key={b.title} title={b.title} note={b.note} />))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
