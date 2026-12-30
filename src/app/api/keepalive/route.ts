import { timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { ping } from "@/lib/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Called once a day by the cron in vercel.json, which sends CRON_SECRET by itself.
// It writes to the database, so the free Supabase project counts as active and is not paused.
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const wanted = Buffer.from(`Bearer ${secret}`);
  if (!secret || given.length !== wanted.length || !timingSafeEqual(given, wanted)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    return NextResponse.json({ ok: true, lastPing: await ping() });
  } catch (err) {
    console.error("[keepalive]", err instanceof Error ? err.message : "unknown error");
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
