import type { IndustryKey } from "./industries";

// The everyday words for each trade, as they appear inside a sentence: "Be the [law firm] they call first".
// `opening` is the first line of the example site. `fit` shrinks the big headlines for the longer names, so they keep to their lines (home page, trade page).
type Words = { who: string; all: string; customer: string; opening: string; fit?: [number, number] };

export const WORDS: Record<IndustryKey, Words> = {
  law: { who: "law firm", all: "law firms", customer: "client", opening: "What happened?" },
  dental: { who: "dentist", all: "dentists", customer: "patient", opening: "Which tooth is it?" },
  medspa: { who: "med spa", all: "med spas", customer: "client", opening: "What day is it for?" },
  restaurant: { who: "restaurant", all: "restaurants", customer: "guest", opening: "Who's coming?" },
  tech: { who: "tech company", all: "tech companies", customer: "buyer", opening: "You have the same customer twice.", fit: [0.91, 0.8] },
  auto: { who: "auto shop", all: "auto shops", customer: "driver", opening: "What does it sound like?" },
  renovation: { who: "renovator", all: "renovators", customer: "homeowner", opening: "Put your kitchen together." },
  plumbing: { who: "plumber", all: "plumbers", customer: "customer", opening: "Where is the water?" },
  electrical: { who: "electrician", all: "electricians", customer: "homeowner", opening: "What can your house run at once?" },
  hvac: { who: "HVAC company", all: "HVAC companies", customer: "customer", opening: "It should be warmer in there.", fit: [0.83, 0.72] },
  landscaping: { who: "landscaper", all: "landscapers", customer: "customer", opening: "One garden, four times a year.", fit: [1, 0.96] },
};

// Where the business name sits on each picture in /public/shots, so a visitor's own name can be set in its place.
// Every number is a share of the picture's width: left, top, line height, type size.
export type NameSpot = { color: string; track: number; desk: [number, number, number, number]; phone: [number, number, number, number] };

export const NAME_SPOTS: Record<IndustryKey, NameSpot> = {
  law: { color: "#2c0f38", track: -0.02, desk: [3.33, 0.83, 3.06, 1.81], phone: [5.64, 3.59, 9.49, 5.64] },
  dental: { color: "#0c3f45", track: -0.02, desk: [2.78, 1.89, 2.22, 1.88], phone: [4.62, 3.85, 6.67, 5.64] },
  medspa: { color: "#2b1a14", track: 0, desk: [2.78, 1.78, 2.15, 1.81], phone: [4.62, 6.53, 6.15, 5.38] },
  restaurant: { color: "#ffffff", track: 0, desk: [2.78, 1.91, 2.43, 2.08], phone: [4.62, 6.2, 7.44, 6.41] },
  tech: { color: "#0d2b1b", track: -0.035, desk: [2.78, 1.55, 2.08, 1.74], phone: [4.62, 5.24, 6.67, 5.38] },
  auto: { color: "#17130a", track: -0.02, desk: [2.78, 1.25, 3.26, 2.08], phone: [4.62, 4.49, 9.23, 5.9] },
  renovation: { color: "#3b1213", track: -0.03, desk: [3.06, 1.64, 2.43, 1.94], phone: [5.13, 5.62, 7.18, 5.64] },
  plumbing: { color: "#12305a", track: -0.03, desk: [2.78, 1.99, 2.36, 1.94], phone: [4.62, 7, 6.67, 5.38] },
  electrical: { color: "#f1eeff", track: 0, desk: [2.78, 1.71, 2.85, 2.36], phone: [4.62, 6.14, 7.69, 6.41] },
  hvac: { color: "#2a0c02", track: -0.04, desk: [3.06, 1.72, 2.29, 1.81], phone: [5.13, 4.1, 6.67, 5.38] },
  landscaping: { color: "#17301f", track: 0, desk: [3.06, 1.46, 2.71, 1.94], phone: [5.13, 4.1, 8.21, 5.9] },
};
