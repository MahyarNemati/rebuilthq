import { NextRequest, NextResponse } from "next/server";
import { openSlots, bookingWindow } from "@/lib/hours";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { busyTimes, storeReady } from "@/lib/store";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!rateLimit(`slots:${getClientIp(req)}`, 40, 60_000).allowed) {
    return NextResponse.json({ error: "Too many requests. Wait a minute and try again." }, { status: 429 });
  }
  if (!storeReady()) return NextResponse.json({ error: "The calendar is not available." }, { status: 503 });
  try {
    const now = Date.now();
    const { from, to } = bookingWindow(now);
    return NextResponse.json({ slots: openSlots(now, await busyTimes(from, to)) }, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[slots]", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ error: "The calendar is not available." }, { status: 503 });
  }
}
