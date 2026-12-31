import { useSyncExternalStore } from "react";

// Real dates for the example sites. The server renders without them, because it doesn't know the visitor's clock.
let opened: Date | null = null;
const never = () => () => {};
export const useNow = () => useSyncExternalStore(never, () => (opened ??= new Date()), () => null);

export const DAY = 86400000;
export const addDays = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
export const midnight = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const daysBetween = (a: Date, b: Date) => Math.round((midnight(b).getTime() - midnight(a).getTime()) / DAY);

const bare = (h: number) => { const m = Math.round((h % 1) * 60), n = Math.floor(h) % 12 || 12; return m ? `${n}:${String(m).padStart(2, "0")}` : `${n}`; };
export const clock = (h: number) => `${bare(h)} ${h < 12 ? "am" : "pm"}`;
export const dayName = (d: Date, now: Date) => {
  const n = daysBetween(now, d);
  if (n === 0) return "Today";
  if (n === 1) return "Tomorrow";
  return d.toLocaleDateString("en-US", n < 7 ? { weekday: "long" } : { weekday: "short", month: "short", day: "numeric" });
};
export const shortDate = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
export const longDate = (d: Date) => d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

type Rules = { starts: number[]; count: number; closed?: number[]; lead?: number; length?: number; from?: Date };
// The next open times. `lead` is the notice needed in hours, `length` turns a time into an arrival window.
export function openTimes(now: Date | null, { starts, count, closed = [0], lead = 1, length, from }: Rules): string[] {
  if (!now) return [];
  const first = from && from > now ? midnight(from) : midnight(now), earliest = now.getTime() + lead * 3600000, out: string[] = [];
  for (let d = 0; d < 21 && out.length < count; d++) {
    const day = addDays(first, d);
    if (closed.includes(day.getDay())) continue;
    for (const h of starts) {
      const at = new Date(day); at.setHours(Math.floor(h), Math.round((h % 1) * 60));
      if (at.getTime() < earliest || out.length >= count) continue;
      out.push(length ? `${dayName(day, now)}, ${bare(h)} to ${bare(h + length)}` : `${dayName(day, now)}, ${clock(h)}`);
    }
  }
  return out;
}
