"use client";

import { useSyncExternalStore } from "react";
import type { IndustryKey } from "./industries";

// The market a visitor says they are in, and the business name they typed. Held in memory for the
// visit so every section of the homepage talks about the same trade. An industry page sets it too,
// so someone who lands on the plumbing page finds a plumbing homepage afterwards.

type Market = { key: IndustryKey; name: string; byHand: boolean };

const START: Market = { key: "plumbing", name: "", byHand: false };
let state = START;
const watchers = new Set<() => void>();

export function setMarket(next: Partial<Market>) {
  state = { ...state, ...next };
  watchers.forEach((tell) => tell());
}

const watch = (tell: () => void) => {
  watchers.add(tell);
  return () => { watchers.delete(tell); };
};

export const useMarket = () => useSyncExternalStore(watch, () => state, () => START);

// A business name usually says what the business does. Order matters: the first match wins,
// so "Green Tree Electric" is an electrician and "Lawn Kings" is not a law firm.
const HINTS: [IndustryKey, RegExp][] = [
  ["plumbing", /plumb|drain|rooter|sewer|\bpipe/i],
  ["electrical", /electric|\bwiring\b|\bvolt/i],
  ["hvac", /hvac|heating|cooling|furnace|\bair\b|climate|refrigerat/i],
  ["landscaping", /landscap|\blawn|garden|\btree|\bturf|nurser/i],
  ["renovation", /renovat|remodel|kitchen|\bbath|construct|contract|builder|carpent/i],
  ["law", /\blaw\b|legal|attorney|lawyer|\bllp\b|abogad|solicitor|barrister/i],
];

export const guessMarket = (name: string) => HINTS.find(([, hint]) => hint.test(name))?.[0] ?? null;
