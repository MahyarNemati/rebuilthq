import { z } from "zod";
import { INDUSTRIES } from "./industries";

// One line fields: control characters are removed so they cannot reach an email header or a calendar file.
const line = (max: number) => z.string().max(max * 2).transform((s) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim()).pipe(z.string().max(max));
const text = (max: number) => z.string().trim().max(max);

const ATTR_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "gbraid", "wbraid", "msclkid", "fbclid", "landing", "referrer"];
const attribution = z.record(z.string(), z.unknown()).optional().default({}).transform((o) =>
  Object.fromEntries(ATTR_KEYS.flatMap((k) => (typeof o[k] === "string" && o[k] ? [[k, (o[k] as string).slice(0, 250)]] : [])))
);

const industry = z.enum(["", "other", ...INDUSTRIES.map((i) => i.key)]).optional().default("");
const phone = line(40).pipe(z.string().regex(/^[+()\d\s.\-x]*$/i, "phone"));
const digits = (s: string) => s.replace(/\D/g, "").length;

export const LeadSchema = z.object({
  name: line(120).pipe(z.string().min(1)),
  business: line(160).optional().default(""),
  email: z.union([z.literal(""), z.email().max(254)]).optional().default(""),
  phone: phone.optional().default(""),
  industry,
  trade: line(80).optional().default(""), // what they typed after choosing "Something else"
  message: text(3000).optional().default(""),
  source: line(60).optional().default(""),
  attribution,
  website2: z.string().optional().default(""),
}).refine((l) => l.email !== "" || digits(l.phone) >= 7, { path: ["contact"], message: "contact" });

export const BookingSchema = z.object({
  start: z.iso.datetime(),
  name: line(120).pipe(z.string().min(1)),
  email: z.email().max(254),
  phone: phone.refine((s) => digits(s) >= 7, "phone"),
  business: line(160).optional().default(""),
  industry,
  trade: line(80).optional().default(""), // what they typed after choosing "Something else"
  notes: text(2000).optional().default(""),
  timezone: line(60).optional().default(""),
  attribution,
  website2: z.string().optional().default(""),
});

const industryName = (key: string) => INDUSTRIES.find((i) => i.key === key)?.name ?? (key === "other" ? "Something else" : "Not given");
type Work = { industry: string; trade: string };
const otherTrade = (w: Work) => (w.industry === "other" ? w.trade : "");
export const workName = (w: Work) => industryName(w.industry) + (otherTrade(w) ? `: ${otherTrade(w)}` : "");
// The database has no column for a typed trade, so it is kept as the first line of the message.
export const withTrade = (w: Work, message: string, max: number) => (otherTrade(w) ? `What they do: ${otherTrade(w)}\n${message}`.trim().slice(0, max) : message);
export const attributionLines = (a: Record<string, string>) => Object.entries(a).map(([k, v]) => `${k}: ${v}`);
