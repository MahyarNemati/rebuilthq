"use client";

import { useEffect, useRef } from "react";
import { MARK_BOWL, MARK_LEG, MARK_STEM } from "./Logo";
import s from "./Footer.module.css";

// The name, rebuilt at the foot of the page. Scrolling down builds it piece by piece: thin, narrow
// letters fill out until the word spans the page. After that the letters under a pointer or a finger
// swell and their neighbours give up the room, using Archivo's own weight and width axes.
// The HTML and CSS hold the finished word, so it is complete without JavaScript or motion.

const LETTERS = "Rebuilth".split("");
const PIECES = LETTERS.length + 1; // the mark goes first
const OVERLAP = 4; // how many pieces are being built at once
const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => n * n * (3 - 2 * n);

export function FootWord() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...el.querySelectorAll<HTMLElement>("span")];
    const mark = el.querySelector("svg")!;

    let room: number[] = [], centre: number[] = [], total = 1;
    let built = 0, builtTo = 0;       // 0 to 1, never goes back
    let at = 0.5, atTo = 0.5;         // where the pointer is along the word
    let press = 0, pressTo = 0;       // how strongly it is felt
    let frame = 0, last = 0;

    const draw = () => {
      const near = centre.map((c) => press * Math.exp(-(((at - c) / 0.11) ** 2)));
      const give = near.reduce((sum, n, i) => sum + n * room[i], 0) / total; // what the neighbours hand over
      const piece = (i: number) => ease(clamp((built * (PIECES + OVERLAP - 1) - i) / OVERLAP));
      mark.style.setProperty("--b", piece(0).toFixed(3));
      letters.forEach((l, i) => {
        const b = piece(i + 1);
        const width = 100 + 25 * near[i] - 34 * give, weight = 700 + 200 * near[i] - 120 * give;
        l.style.fontVariationSettings = `"wdth" ${(62 + (width - 62) * b).toFixed(2)}, "wght" ${(200 + (weight - 200) * b).toFixed(1)}`;
        l.style.setProperty("--b", b.toFixed(3));
        l.style.setProperty("--n", near[i].toFixed(3));
      });
    };

    // Follows the clock, not the frame count, so it takes the same time on any screen.
    const tick = (now: number) => {
      const ms = last ? now - last : 16;
      const toward = (from: number, to: number, pace: number) => from + (to - from) * (1 - Math.exp(-ms / pace));
      last = now;
      built = toward(built, builtTo, 160);
      at = toward(at, atTo, 95);
      press = toward(press, pressTo, 150);
      const still = Math.abs(builtTo - built) < 0.001 && Math.abs(atTo - at) < 0.001 && Math.abs(pressTo - press) < 0.002;
      if (still) { built = builtTo; at = atTo; press = pressTo; }
      draw();
      frame = still ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };

    const scroll = () => {
      const box = el.getBoundingClientRect();
      const next = clamp((innerHeight - box.top) / (box.height * 1.25));
      if (next > builtTo) { builtTo = next; wake(); }
    };
    const measure = () => {
      const box = el.getBoundingClientRect();
      letters.forEach((l) => { l.style.fontVariationSettings = ""; });
      room = letters.map((l) => l.offsetWidth);
      centre = letters.map((l) => { const r = l.getBoundingClientRect(); return (r.left + r.width / 2 - box.left) / box.width; });
      total = room.reduce((a, b) => a + b, 0) || 1;
      draw();
      scroll();
    };

    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      atTo = clamp((e.clientX - box.left) / box.width);
      if (pressTo === 0 && press < 0.05) at = atTo; // begin under the pointer, not where it last left
      pressTo = 1;
      wake();
    };
    const leave = () => { pressTo = 0; wake(); };
    const up = (e: PointerEvent) => { if (e.pointerType !== "mouse") leave(); };

    const sizes = new ResizeObserver(measure); // reports once straight away
    sizes.observe(el);
    void document.fonts.ready.then(() => { if (el.isConnected) measure(); });
    addEventListener("scroll", scroll, { passive: true });
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    el.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      removeEventListener("scroll", scroll);
      el.removeEventListener("pointerdown", move);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
      el.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div className="wrap" aria-hidden="true">
      <div className={s.stage}>
        <div className={s.word} ref={root}>
          <svg viewBox="6 4 37 40" focusable="false">
            <path d={MARK_STEM} /><path d={MARK_BOWL} /><path d={MARK_LEG} />
          </svg>
          {LETTERS.map((l, i) => <span key={i}>{l}</span>)}
        </div>
      </div>
    </div>
  );
}
