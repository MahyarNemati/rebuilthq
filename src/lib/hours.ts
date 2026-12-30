// When calls can be booked. This is the only place to change the hours.

export const CALL = {
  timezone: "America/Toronto",
  minutes: 30,
  minNoticeHours: 48,
  maxDays: 30,
  // 0 is Sunday. A day that is not listed is closed.
  hours: {
    1: ["10:00", "17:00"],
    2: ["10:00", "17:00"],
    3: ["10:00", "17:00"],
    4: ["10:00", "17:00"],
    5: ["10:00", "16:00"],
  } as Record<number, [string, string]>,
  // Month and day. Other days off go in the rebuilth.blocked_times table.
  closedEveryYear: ["01-01", "12-25", "12-26"],
};

export type Span = { start: number; end: number };

const parts = (ms: number, timeZone: string) => {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat("en-US", {
      timeZone, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
    }).formatToParts(ms).map((x) => [x.type, Number(x.value)])
  );
  return { y: p.year, m: p.month, d: p.day, asUtc: Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) };
};

// The moment a wall clock in `timeZone` shows this date and time, daylight saving included.
export function zonedTime(y: number, m: number, d: number, hhmm: string, timeZone = CALL.timezone): number {
  const [h, min] = hhmm.split(":").map(Number);
  const wall = Date.UTC(y, m - 1, d, h, min);
  const offsetAt = (ms: number) => parts(ms, timeZone).asUtc - ms;
  const first = wall - offsetAt(wall);
  return wall - offsetAt(first);
}

// Every open start time, as ISO strings, given what is already taken.
export function openSlots(now: number, busy: Span[] = []): string[] {
  const earliest = now + CALL.minNoticeHours * 3_600_000;
  const latest = now + CALL.maxDays * 86_400_000;
  const today = parts(now, CALL.timezone);
  const length = CALL.minutes * 60_000;
  const out: string[] = [];

  for (let i = 0; i <= CALL.maxDays; i++) {
    const day = new Date(Date.UTC(today.y, today.m - 1, today.d + i));
    const open = CALL.hours[day.getUTCDay()];
    if (!open || CALL.closedEveryYear.includes(day.toISOString().slice(5, 10))) continue;
    const at = (t: string) => zonedTime(day.getUTCFullYear(), day.getUTCMonth() + 1, day.getUTCDate(), t);
    const close = at(open[1]);
    for (let start = at(open[0]); start + length <= close; start += length) {
      if (start < earliest || start > latest) continue;
      if (busy.some((b) => b.start < start + length && b.end > start)) continue;
      out.push(new Date(start).toISOString());
    }
  }
  return out;
}

export const bookingWindow = (now: number) => ({ from: new Date(now), to: new Date(now + (CALL.maxDays + 1) * 86_400_000) });
