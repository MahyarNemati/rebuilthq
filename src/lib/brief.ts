"use client";

import { useSyncExternalStore } from "react";
import { EXTRAS, PACKAGES } from "./packages";

// What a visitor puts together before the call: sites and colours they like, and a package with extras.
// Held in memory for the visit, like the market, and sent along as notes when they book.

export const THEMES = [
  { name: "Aubergine", bg: "#e8dff3", ink: "#2c0f38", accent: "#8a3fb0", on: "#ffffff" },
  { name: "Quiet navy", bg: "#f1f5fb", ink: "#10233f", accent: "#2f5fd0", on: "#ffffff" },
  { name: "Forest", bg: "#e4eee2", ink: "#17301f", accent: "#2f7d4f", on: "#ffffff" },
  { name: "Brick", bg: "#f7e5df", ink: "#3b1213", accent: "#b5391f", on: "#ffffff" },
  { name: "Sunshine", bg: "#ffd21f", ink: "#17130a", accent: "#ffffff", on: "#17130a" },
  { name: "Midnight", bg: "#1d1847", ink: "#f1eeff", accent: "#ffc94d", on: "#1d1847" },
];
export const FEELS = ["Classic", "Calm", "Bold", "Friendly"] as const;

type Brief = { likes: string[]; theme: number; feel: number; look: boolean; pack: number; extras: boolean[]; plan: boolean };

// `look` and `plan` turn true once the visitor has chosen something themselves, so nobody's notes claim a choice they never made.
const START: Brief = { likes: [""], theme: 0, feel: 0, look: false, pack: 1, extras: EXTRAS.map(() => false), plan: false };
let state = START;
const watchers = new Set<() => void>();

export function setBrief(next: Partial<Brief>) {
  state = { ...state, ...next };
  watchers.forEach((tell) => tell());
}
const watch = (tell: () => void) => { watchers.add(tell); return () => { watchers.delete(tell); }; };
export const useBrief = () => useSyncExternalStore(watch, () => state, () => START);

export const included = (extra: number, pack: number) => pack >= EXTRAS[extra].from;

export function briefLines(b: Brief, whose: "you" | "they") {
  const likes = b.likes.map((x) => x.trim()).filter(Boolean);
  const added = EXTRAS.filter((x, i) => b.extras[i] && !included(i, b.pack)).map((x) => x.name.toLowerCase());
  return [
    ...(b.look ? [`${THEMES[b.theme].name} colours, ${FEELS[b.feel].toLowerCase()} feeling`] : []),
    ...(likes.length ? [`Sites ${whose} like: ${likes.join(", ")}`] : []),
    ...(b.plan ? [`${PACKAGES[b.pack].name}${added.length ? `, with ${added.join(", ")}` : ""}`] : []),
  ];
}
