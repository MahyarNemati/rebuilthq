# Rebuilth

The website for Rebuilth, a website and app studio for law firms, contractors and the trades. Next.js, React and
Supabase, hosted on Vercel.

## Run it

```bash
npm ci
npm run dev
```

The site runs without any settings. `/book` then asks for a call one question at a time, without the calendar. Copy `.env.example`
to `.env.local` to turn the rest on. This repository is public, so never commit a real value.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/lib/industries.ts` | All copy for the industry pages |
| `src/lib/hours.ts` | Days, hours, notice period and days off for bookings |
| `src/concepts/` | The concept websites |
| `src/apps/` | The three demo apps |
| `src/app/(site)/` | Public pages |
| `src/app/start/` | Landing pages for ads, hidden from search |
| `src/app/api/` | Bookings, messages, website audit, keep alive |
| `supabase/booking.sql` | Database for bookings and messages |
| `src/legacy/` | The old law homepage, not part of the build |

## Turn on the calendar

1. Run `supabase/booking.sql` in the Supabase SQL editor. It adds a separate `rebuilth` schema and functions named
   `rebuilth_*`. It changes nothing else and is safe to run twice.
2. In Vercel set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY` and `CRON_SECRET` (any long random text).
3. Set `LEAD_NOTIFY_EMAIL`, plus `SMTP_USER` and `SMTP_PASS` or `RESEND_API_KEY`, to get an email for each booking.
   Without them bookings are still saved, but nobody is told.
4. Deploy. `vercel.json` calls `/api/keepalive` once a day, which writes one row so the free project is not paused.
   Vercel runs scheduled calls on production deployments only.

## Before you push

```bash
npm run lint && npx tsc --noEmit && npm run build
```

## Rules for this site

- Example businesses are invented and always labeled "Concept project".
- No made up clients, reviews, results or numbers.
- Visible copy uses plain sentences with no dashes.
