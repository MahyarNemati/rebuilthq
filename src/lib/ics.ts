import { SITE } from "./site";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/([,;])/g, "\\$1");
const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

// Calendar lines may be at most 75 bytes long, so longer ones continue on the next line after a space.
function fold(line: string) {
  const out: string[] = [];
  let cur = "", size = 0;
  for (const ch of line) {
    const n = Buffer.byteLength(ch);
    if (size + n > 73) { out.push(cur); cur = " "; size = 1; }
    cur += ch; size += n;
  }
  return [...out, cur].join("\r\n");
}

export function callInvite(b: { id: string; start: Date; end: Date; phone: string; now?: Date }) {
  const cancel = `${SITE.url}/book/cancel?id=${b.id}`;
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Rebuilth//Calls//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${b.id}@rebuilth.com`,
    `DTSTAMP:${stamp(b.now ?? new Date())}`,
    `DTSTART:${stamp(b.start)}`,
    `DTEND:${stamp(b.end)}`,
    "SUMMARY:Call with Rebuilth",
    `DESCRIPTION:${esc(`We will call you at ${b.phone}.\nTo cancel: ${cancel}`)}`,
    `LOCATION:${esc("Phone call")}`,
    "STATUS:CONFIRMED",
    "BEGIN:VALARM", "TRIGGER:-PT30M", "ACTION:DISPLAY", "DESCRIPTION:Call with Rebuilth in 30 minutes", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].map(fold).join("\r\n") + "\r\n";
}
