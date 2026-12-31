import { NextRequest, NextResponse } from "next/server";
import { attributionLines, BookingSchema, withTrade, workName } from "@/lib/forms";
import { CALL, openSlots } from "@/lib/hours";
import { callInvite } from "@/lib/ics";
import { alertOwner, delivered, sendMail } from "@/lib/mail";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { SITE } from "@/lib/site";
import { createBooking, StoreError } from "@/lib/store";

export const runtime = "nodejs";
export const maxDuration = 30;

const fail = (status: number, code: string, error: string) => NextResponse.json({ code, error }, { status });

const show = (d: Date, timeZone: string) =>
  new Intl.DateTimeFormat("en-CA", { timeZone, weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true, timeZoneName: "short" }).format(d);

function validZone(tz: string) {
  try { new Intl.DateTimeFormat("en", { timeZone: tz }); return Boolean(tz); } catch { return false; }
}

export async function POST(req: NextRequest) {
  if (!rateLimit(`booking:${getClientIp(req)}`, 5, 60_000).allowed) return fail(429, "busy", "Too many tries. Wait a minute, then book again.");

  const parsed = BookingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return fail(400, field || "form", "Check your name, email and phone number, then book again.");
  }
  const b = parsed.data;
  if (b.website2) return fail(400, "form", "Check the form, then book again.");
  const start = new Date(b.start);
  if (!openSlots(Date.now()).includes(start.toISOString())) return fail(409, "slot_taken", "That time is no longer open. Pick another one.");

  let id: string;
  try {
    id = await createBooking({ ...b, notes: withTrade(b, b.notes, 2000), start: start.toISOString(), minutes: CALL.minutes });
  } catch (err) {
    const code = err instanceof StoreError ? err.code : "unknown";
    if (code === "slot_taken" || code === "bad_time") return fail(409, "slot_taken", "Someone just took that time. Pick another one.");
    if (code === "too_many") return fail(409, "too_many", "You already have two calls booked. Cancel one of them to pick a new time.");
    console.error("[booking]", err instanceof Error ? err.message : code);
    return fail(503, "store", "The booking was not saved. Try again in a minute.");
  }

  const end = new Date(start.getTime() + CALL.minutes * 60_000);
  const ics = callInvite({ id, start, end, phone: b.phone });
  const zone = validZone(b.timezone) ? b.timezone : CALL.timezone;
  const cancelUrl = `${SITE.url}/book/cancel?id=${id}`;

  const [, emailed] = await Promise.all([
    alertOwner(
      `Call booked: ${b.business || b.name}, ${show(start, CALL.timezone)}`,
      [
        `When: ${show(start, CALL.timezone)}`, `Their time: ${show(start, zone)}`, `Name: ${b.name}`, `Business: ${b.business || "Not given"}`,
        `Industry: ${workName(b)}`, `Phone: ${b.phone}`, `Email: ${b.email}`, `Notes: ${b.notes || "None"}`, ...attributionLines(b.attribution),
      ].join("\n"),
      b.email
    ),
    delivered("client email", sendMail({
      to: [b.email], subject: `Your call with ${SITE.name}, ${show(start, zone)}`, ics, replyTo: SITE.email || undefined,
      text: `Hi ${b.name},\n\nYour call is booked for ${show(start, zone)}. We will call you at ${b.phone}. It takes up to ${CALL.minutes} minutes.\n\nIf the time stops working, cancel here and pick another one:\n${cancelUrl}\n\n${SITE.name}\n${SITE.url}`,
    })),
  ]);

  return NextResponse.json({ id, start: start.toISOString(), end: end.toISOString(), ics, emailed });
}
