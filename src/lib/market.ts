"use client";

import { useSyncExternalStore } from "react";
import { byKey, CONCEPTS, type IndustryKey } from "./industries";
import { WORDS } from "./words";

// The market a visitor says they are in, and the business name they typed. Held in memory for the
// visit so every section of the homepage talks about the same trade. An industry page sets it too,
// so someone who lands on the plumbing page finds a plumbing homepage afterwards. Law firms come first.

type Market = { key: IndustryKey; name: string; byHand: boolean };

const START: Market = { key: "law", name: "", byHand: false };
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
  ["dental", /dental|dentist|orthodon|\bteeth\b|\bsmiles?\b|endodon|periodon/i],
  ["medspa", /med(ical)? ?spa|medspa|aesthetic|\bskin\b|\blaser\b|botox|\bspa\b|dermatolog/i],
  ["auto", /\bauto\b|automotive|mechanic|\bmotors?\b|\bgarage\b(?! door)|\btires?\b|collision|transmission|\bbrakes?\b|muffler/i],
  ["restaurant", /restaurant|bistro|trattoria|osteria|pizz|\bcaf[eé]|coffee|\bgrill\b|\bdiner\b|\beatery|\btacos?\b|sushi|ramen|noodle|baker|tavern|\bbbq\b|brasserie|cantina|steakhouse|\bkitchen (and|&) bar/i],
  ["plumbing", /plumb|drain|rooter|sewer|\bpipe/i],
  ["electrical", /electric|\bwiring\b|\bvolt/i],
  ["hvac", /hvac|heating|cooling|furnace|\bair\b|climate|refrigerat/i],
  ["landscaping", /landscap|\blawn|garden|\btree|\bturf|nurser/i],
  ["renovation", /renovat|remodel|kitchen|\bbath|construct|contract|builder|carpent/i],
  ["law", /\blaw\b|legal|attorney|lawyer|\bllp\b|abogad|solicitor|barrister/i],
  ["tech", /\btech|software|\bsaas\b|\bapps?\b|cyber|\bcloud\b|\bdata\b|\bai\b|\blabs?\b|digital|\bsystems?\b|\bit (services|support|solutions)/i],
];

export const guessMarket = (name: string) => HINTS.find(([, hint]) => hint.test(name))?.[0] ?? null;

// Everything a section needs to talk about the visitor's trade. `shown` is their name, or the example's until they type one.
export function useTrade() {
  const { key, name, byHand } = useMarket();
  const typed = name.trim();
  return { key, name, byHand, typed, shown: typed || CONCEPTS[key].name, words: WORDS[key], industry: byKey[key], concept: CONCEPTS[key] };
}

// "Marlow Electric" is an electrician. Follow the name until the visitor picks a trade themselves.
export function renameTo(name: string) {
  const guess = state.byHand ? null : guessMarket(name);
  setMarket({ name, ...(guess ? { key: guess } : {}) });
}
