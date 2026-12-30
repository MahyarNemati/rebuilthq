import "server-only";
import nodemailer from "nodemailer";

// Email and webhook delivery. Every function returns true only when something was really delivered.
//   SMTP_USER + SMTP_PASS (a Gmail App Password works), optional SMTP_HOST, SMTP_PORT, SMTP_FROM
//   or RESEND_API_KEY + LEAD_FROM_EMAIL
//   LEAD_NOTIFY_EMAIL: where alerts go, comma separated for several people
//   LEAD_WEBHOOK_URL: optional Slack, Zapier or Make webhook

type Mail = { to: string[]; subject: string; text: string; replyTo?: string; ics?: string };

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").slice(0, 200);

export async function sendMail(m: Mail): Promise<boolean> {
  if (!m.to.length) return false;
  const subject = oneLine(m.subject);
  const { SMTP_USER: user, SMTP_PASS: pass, RESEND_API_KEY: resend } = process.env;

  if (user && pass) {
    const port = Number(process.env.SMTP_PORT) || 465;
    const transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com", port, secure: port === 465, auth: { user, pass },
      connectionTimeout: 8_000, greetingTimeout: 8_000, socketTimeout: 12_000,
    });
    await transport.sendMail({
      from: process.env.SMTP_FROM || `Rebuilth <${user}>`, to: m.to, replyTo: m.replyTo, subject, text: m.text,
      attachments: m.ics ? [{ filename: "rebuilth-call.ics", content: m.ics, contentType: "text/calendar; charset=utf-8" }] : undefined,
    });
    return true;
  }

  if (resend) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resend}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || "Rebuilth <onboarding@resend.dev>", to: m.to, reply_to: m.replyTo, subject, text: m.text,
        attachments: m.ics ? [{ filename: "rebuilth-call.ics", content: Buffer.from(m.ics).toString("base64") }] : undefined,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Resend answered ${res.status}`);
    return true;
  }
  return false;
}

async function sendWebhook(text: string): Promise<boolean> {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return false;
  const res = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }), signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) throw new Error(`Webhook answered ${res.status}`);
  return true;
}

// Runs a delivery, logs the reason (never the person's details) and reports whether it worked.
export async function delivered(what: string, job: Promise<unknown>): Promise<boolean> {
  try {
    return Boolean(await job);
  } catch (err) {
    console.error(`[${what}] failed:`, err instanceof Error ? err.message : "unknown error");
    return false;
  }
}

export async function alertOwner(subject: string, text: string, replyTo?: string): Promise<boolean> {
  const to = (process.env.LEAD_NOTIFY_EMAIL ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const results = await Promise.all([
    delivered("owner email", sendMail({ to, subject, text, replyTo })),
    delivered("owner webhook", sendWebhook(`${oneLine(subject)}\n${text}`)),
  ]);
  return results.some(Boolean);
}
