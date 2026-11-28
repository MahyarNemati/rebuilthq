import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

// Lead capture for the free consultation form.
//
// Delivery (configure any of these in Vercel → Settings → Environment Variables):
//   SMTP_USER + SMTP_PASS (free: Gmail App Password) → email via SMTP
//   RESEND_API_KEY + LEAD_NOTIFY_EMAIL (+ optional LEAD_FROM_EMAIL) → email via Resend
//   LEAD_WEBHOOK_URL (or SLACK_WEBHOOK_URL) → Slack / Zapier / Make / Google Sheets webhook
// Every lead is also written to the Vercel function logs as a fallback.

const InquirySchema = z.object({
  name: z.string().trim().min(1).max(200),
  firm: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional().default(""),
  city: z.string().trim().min(1).max(120),
  website: z.string().trim().max(300).optional().default(""),
  practiceArea: z.string().trim().min(1).max(80),
  hasWebsite: z.enum(["none", "outdated", "ok"]).optional().default("none"),
  languages: z.array(z.string().max(40)).max(12).optional().default([]),
  message: z.string().trim().max(2000).optional().default(""),
  hp: z.string().optional().default(""),
});

type Inquiry = z.infer<typeof InquirySchema>;

// Leads go here unless LEAD_NOTIFY_EMAIL overrides it (comma-separated for several).
const DEFAULT_NOTIFY_EMAIL = "mntleotest@gmail.com";

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));
}

function summary(l: Inquiry) {
  return [
    `New consultation request — ${l.firm}`,
    `Current website: ${{ none: "No website yet", outdated: "Has one, needs work", ok: "Has one, happy with it" }[l.hasWebsite]}`,
    `Name: ${l.name}`,
    `Email: ${l.email}`,
    `Phone: ${l.phone || "—"}`,
    `Practice: ${l.practiceArea}`,
    `City: ${l.city}`,
    `Languages: ${l.languages.length ? l.languages.join(", ") : "—"}`,
    `Website: ${l.website || "—"}`,
    `Notes: ${l.message || "—"}`,
  ].join("\n");
}

// Free option: Gmail (or Brevo, Mailjet...) over SMTP.
//   SMTP_USER + SMTP_PASS (Gmail App Password), optional SMTP_HOST / SMTP_PORT / SMTP_FROM
async function sendSmtp(l: Inquiry) {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return false;
  const port = Number(process.env.SMTP_PORT) || 465;
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port,
    secure: port === 465,
    auth: { user, pass },
  });
  await transport.sendMail({
    from: process.env.SMTP_FROM || `Rebuilth Leads <${user}>`,
    to: (process.env.LEAD_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL).split(",").map((s) => s.trim()),
    replyTo: l.email,
    subject: `New consultation request: ${l.firm} (${l.practiceArea}, ${l.city})`,
    html: `<pre style="font:14px/1.6 ui-monospace,monospace">${escapeHtml(summary(l))}</pre>`,
    text: summary(l),
  });
  return true;
}

async function sendEmail(l: Inquiry) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_NOTIFY_EMAIL || DEFAULT_NOTIFY_EMAIL;
  if (!key) return false;
  const from = process.env.LEAD_FROM_EMAIL || "Rebuilth Leads <onboarding@resend.dev>";
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: l.email,
      subject: `New consultation request: ${l.firm} (${l.practiceArea}, ${l.city})`,
      html: `<pre style="font:14px/1.6 ui-monospace,monospace">${escapeHtml(summary(l))}</pre>`,
      text: summary(l),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return true;
}

async function sendWebhook(l: Inquiry) {
  const url = process.env.LEAD_WEBHOOK_URL || process.env.SLACK_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: summary(l), ...l, hp: undefined, submittedAt: new Date().toISOString() }),
  });
  if (!res.ok) throw new Error(`Webhook ${res.status}`);
  return true;
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const { allowed } = rateLimit(`inquiry:${ip}`, 5, 60_000);
  if (!allowed) {
    return NextResponse.json({ success: false, error: "Too many requests" }, { status: 429 });
  }

  let lead: Inquiry;
  try {
    lead = InquirySchema.parse(await req.json());
  } catch {
    return NextResponse.json({ success: false, error: "Please fill in the required fields" }, { status: 400 });
  }

  // Bots fill the hidden field — pretend success, drop it.
  if (lead.hp) return NextResponse.json({ success: true });

  // Fallback record in Vercel logs (Project → Logs, search "[LEAD]").
  console.log("[LEAD]", JSON.stringify({ ...lead, hp: undefined, submittedAt: new Date().toISOString() }));

  const results = await Promise.allSettled([sendSmtp(lead), sendEmail(lead), sendWebhook(lead)]);
  results.forEach((r) => {
    if (r.status === "rejected") console.error("[LEAD] delivery failed:", r.reason instanceof Error ? r.reason.message : r.reason);
  });

  return NextResponse.json({ success: true });
}
