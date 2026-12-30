import "server-only";

// Talks to the functions in supabase/booking.sql over the Supabase REST API.
// SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY are server only: never prefix them with NEXT_PUBLIC_.

export const storeReady = () => Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_PUBLISHABLE_KEY);

export class StoreError extends Error {
  constructor(public code: string) { super(code); }
}

async function rpc<T>(fn: string, args: Record<string, unknown> = {}): Promise<T> {
  if (!storeReady()) throw new StoreError("not_configured");
  const base = process.env.SUPABASE_URL!.replace(/\/+$/, "");
  const res = await fetch(`${base}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: process.env.SUPABASE_PUBLISHABLE_KEY!, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) {
    const detail = (await res.json().catch(() => null)) as { message?: string } | null;
    const known = ["slot_taken", "bad_time", "too_many"].find((c) => detail?.message === c);
    throw new StoreError(known ?? `http_${res.status}`);
  }
  return (await res.json()) as T;
}

export type Attribution = Record<string, string>;

export async function busyTimes(from: Date, to: Date) {
  const rows = await rpc<{ starts_at: string; ends_at: string }[]>("rebuilth_busy_times", { p_from: from.toISOString(), p_to: to.toISOString() });
  return rows.map((r) => ({ start: Date.parse(r.starts_at), end: Date.parse(r.ends_at) }));
}

export const createBooking = (b: {
  start: string; minutes: number; name: string; email: string; phone: string;
  business: string; industry: string; notes: string; timezone: string; attribution: Attribution;
}) =>
  rpc<string>("rebuilth_create_booking", {
    p_starts_at: b.start, p_minutes: b.minutes, p_name: b.name, p_email: b.email, p_phone: b.phone, p_business: b.business,
    p_industry: b.industry, p_notes: b.notes, p_timezone: b.timezone, p_attribution: b.attribution,
  });

export type BookingState = { starts_at: string; ends_at: string; status: "confirmed" | "cancelled" };

export async function getBooking(id: string): Promise<BookingState | null> {
  const rows = await rpc<BookingState[]>("rebuilth_get_booking", { p_id: id });
  return rows[0] ?? null;
}

export const cancelBooking = (id: string) => rpc<string | null>("rebuilth_cancel_booking", { p_id: id });

export const createLead = (l: {
  name: string; email: string; phone: string; business: string; industry: string; message: string; source: string; attribution: Attribution;
}) =>
  rpc<string>("rebuilth_create_lead", {
    p_name: l.name, p_email: l.email, p_phone: l.phone, p_business: l.business, p_industry: l.industry,
    p_message: l.message, p_source: l.source, p_attribution: l.attribution,
  });

export const ping = () => rpc<string>("rebuilth_ping");
