# Rebuilth rebuild: plan and status

Goal: turn "Rebuilth for Lawyers" into Rebuilth, a website and app development company, with one deep
page per industry, working concept projects, and a calendar where prospects book a call.

Status: the site is built and tested against a local copy of the database. What is left needs the owner's accounts.

## Left to do (needs the owner)
1. **Supabase.** Organization "doggy", the project named after the owner's email, us-west-2. Do not touch "vytl".
   - Check that the project is active, then look before adding anything:
     `select schemaname, relname, n_live_tup from pg_stat_user_tables order by 1, 2;`
     If it lists the owner's own tables, tell them what is there and ask first.
   - Run `supabase/booking.sql` in the SQL editor. Copy the project URL and the publishable key.
2. **Vercel.** Ask first. Set `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `CRON_SECRET`, then `LEAD_NOTIFY_EMAIL` with
   `SMTP_USER` and `SMTP_PASS` or `RESEND_API_KEY`. Redeploy the preview.
3. **Test on the preview.** Book a call, check the alert email, cancel it, then delete the row:
   `delete from rebuilth.bookings where email = '<the test email>';`
   The cancel link in the email points at rebuilth.com, so on a preview swap in the preview address.
   Call `/api/keepalive` with `Authorization: Bearer <CRON_SECRET>` and see `last_ping` move:
   `select * from rebuilth.heartbeat;`
4. **Owner answers.** Confirmed: the hours in `src/lib/hours.ts`; the promises in the copy (free 30 minute call, one
   written price before work, answer by the next business day, client owns everything); and alerts go to the owner's
   Claude account email (never write the address here, the repository is public). Still open: can `src/legacy/` be
   deleted, and should the old `/demo` pages stay up.
5. Merge to main and deploy only after the owner approves. The daily cron starts with the production deployment.

## Left alone on purpose
`/demo/*`, `/admin` and their API routes are the older tools. The demo pages name real businesses, so review them
before launch. They are not linked from the new site.

## Design direction
White paper, ink navy and one theme blue (tokens in `src/app/globals.css`), one family (Archivo with its width axis),
12 column grid, left aligned, hairlines instead of boxes. The owner rejected a colour per industry: keep the site's own
chrome to the one hue. The concept sites keep their own palettes.

Signature: the homepage is about the visitor's market. The hero is one sentence, "I run [name], [a plumbing company]".
The name is a text field and the trade is one menu, never a row of six tabs (the owner does not want the trades
listed out to click through). Typing a name that says the trade ("Marlow Electric") picks it. Under the sentence the
board shows that market: its hook, then one customer at a time (what they search, the page they land on, what that
page wins, from `searches.rows` in `src/lib/industries.ts`), beside the live concept site with the typed name on it.
The sections below (before they call, the app demo, the audit menu, the booking link) follow the same market through
`src/lib/market.ts`, and visiting an industry page sets it. Industry pages are reached from the Industries menu in the
header, the hero link and the footer. Everything else stays quiet. Avoid: dark hero with lime button, stock photos, card grids, eyebrow labels, all caps
labels, arrows in buttons, middle dots, single coloured words in headlines. No dashes or hyphens in visible copy.

Honesty rule: each concept carries one short "Concept project" label. The owner does not want the copy to dwell on
the businesses being invented, so do not add "invented", "fictional" or "made up". Never call them clients. No invented clients, reviews, results or numbers.

## What was built
1. Concept sites in `src/concepts/`, each a React component taking `name`, styled with CSS modules and container queries
   so it works in a browser frame, a phone frame and full screen. Own typeface each (next/font, `preload: false`):
   - law, Halden & Osei, Besley, pale lilac and aubergine: "What happened?" situation picker with first steps
   - renovation, Brae & Joist, Familjen Grotesk: SVG kitchen elevation, choose cabinets, counter, tile, live budget range
   - plumbing, Pennywhistle Plumbing, Bricolage Grotesque: cutaway house, press a fixture to trace its pipe
   - electrical, Halfmoon Electric, Big Shoulders: breaker panel lights a house at night, 100 amp load meter
   - hvac, Evenkeel Air, Lexend: thermostat dial changes the page from heating to tune ups to cooling
   - landscaping, Moss & Meridian, Young Serif: planting plan that changes with the four seasons
2. Three interactive phone apps: crew job app (trades), client case portal (law), renovation site diary.
3. Pages: `/`, `/[industry]` for the six slugs, `/websites`, `/apps`, `/work`, `/live/[key]` (noindex), `/audit`,
   `/book`, `/start`, `/start/[industry]` (ad landing pages, no menu, short form, noindex), `/start/thanks`, `/privacy`.
4. `/api/audit`: take an industry so trades are not scored on law firm checks.
5. SEO: per page metadata, Service, FAQPage and BreadcrumbList JSON-LD, sitemap, robots, llms.txt, share images, icons.
6. Leads store `utm_*` and `gclid`. The thank you page is the ad conversion page.
7. Verify with Playwright at 1440 and 390 wide, keyboard use, reduced motion, build, lint, types.

## Booking calendar
Main call to action across the site: "Book a call". Weekdays 10:00 to 17:00 (Friday to 16:00), 30 minutes,
America/Toronto, times shown in the visitor's own timezone, 2 to 30 days ahead with a minimum notice period.
- Supabase tables with row level security on and no public policies. Access only through functions that list busy
  times and create a booking or a lead. A unique index on the start time prevents double booking.
- Server only environment variables: `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`. Keep the SQL in `supabase/`.
- Owner alert by SMTP (`SMTP_USER`, `SMTP_PASS`, `LEAD_NOTIFY_EMAIL`), calendar file for the client.
- If storage is not configured, `/book` shows the project form instead of a broken calendar.
- `vercel.json` daily cron calling `/api/keepalive`, which runs a real query so the free project is not paused.
  Protect it with `CRON_SECRET`.
