import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CALL } from "@/lib/hours";
import { alertOwner } from "@/lib/mail";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { cancelBooking } from "@/lib/store";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  if (!rateLimit(`cancel:${getClientIp(req)}`, 10, 60_000).allowed) return NextResponse.json({ error: "Too many tries. Wait a minute and try again." }, { status: 429 });
  const parsed = z.object({ id: z.uuid() }).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "This cancel link is incomplete. Open it again from your email or calendar." }, { status: 400 });
  try {
    const start = await cancelBooking(parsed.data.id);
    if (!start) return NextResponse.json({ error: "There is no upcoming call to cancel here. It may already be cancelled." }, { status: 404 });
    const when = new Intl.DateTimeFormat("en-CA", { timeZone: CALL.timezone, dateStyle: "full", timeStyle: "short" }).format(new Date(start));
    await alertOwner(`Call cancelled: ${when}`, `The call on ${when} was cancelled by the person who booked it. That time is open again.`);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[cancel]", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ error: "The call was not cancelled. Try again in a minute." }, { status: 503 });
  }
}
