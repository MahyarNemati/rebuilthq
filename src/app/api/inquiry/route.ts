import { NextRequest, NextResponse } from "next/server";
import { attributionLines, LeadSchema, withTrade, workName } from "@/lib/forms";
import { alertOwner, delivered } from "@/lib/mail";
import { getClientIp, rateLimit } from "@/lib/rate-limit";
import { SITE } from "@/lib/site";
import { createLead, storeReady } from "@/lib/store";

export const runtime = "nodejs";
export const maxDuration = 30;

// Answers ok only when the message was stored or delivered somewhere a person will see it.
export async function POST(req: NextRequest) {
  if (!rateLimit(`inquiry:${getClientIp(req)}`, 5, 60_000).allowed) {
    return NextResponse.json({ error: "Too many tries. Wait a minute, then send it again." }, { status: 429 });
  }
  const parsed = LeadSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    const error = field === "contact" ? "Add an email address or a phone number so we can answer."
      : field === "email" ? "That email address looks incomplete." : field === "phone" ? "That phone number has letters or symbols we can't dial."
      : "Add your name, then send it again.";
    return NextResponse.json({ field, error }, { status: 400 });
  }
  const l = parsed.data;
  if (l.website2) return NextResponse.json({ ok: true }); // hidden field, only bots fill it in

  const results = await Promise.all([
    storeReady() ? delivered("lead store", createLead({ ...l, message: withTrade(l, l.message, 3000) })) : false,
    alertOwner(
      `New project: ${l.business || l.name}`,
      [`Name: ${l.name}`, `Business: ${l.business || "Not given"}`, `Industry: ${workName(l)}`, `Email: ${l.email || "Not given"}`,
        `Phone: ${l.phone || "Not given"}`, `Message: ${l.message || "None"}`, `Sent from: ${l.source || "Not given"}`, ...attributionLines(l.attribution)].join("\n"),
      l.email || undefined
    ),
  ]);
  if (results.some(Boolean)) return NextResponse.json({ ok: true });

  console.error("[inquiry] not delivered: no storage, email or webhook worked");
  return NextResponse.json(
    { error: SITE.phone ? `Your message did not go through. Call us at ${SITE.phone} instead.` : SITE.email ? `Your message did not go through. Email us at ${SITE.email} instead.` : "Your message did not go through. Your text is still here, so try again in a few minutes." },
    { status: 502 }
  );
}
