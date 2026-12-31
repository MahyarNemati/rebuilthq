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
   written price before work, answer by the next business day, client owns everything); and alerts go to the
   address the owner chose on 2026-12-31, which is not their Claude account email. Ask them for it, and never write it
   here: the repository is public. Still open: can `src/legacy/` be
   deleted, and should the old `/demo` pages stay up.
5. Merge to main and deploy only after the owner approves. The daily cron starts with the production deployment.

## Left alone on purpose
`/demo/*`, `/admin` and their API routes are the older tools. The demo pages name real businesses, so review them
before launch. They are not linked from the new site.

## Design direction
One theme blue, ink navy and white (tokens and surfaces in `src/app/globals.css`), one family (Archivo with its width
axis), pill buttons in two styles, few text sizes, big sections in blue, ink, wash or white. The owner rejected a colour per
industry: keep the site's own chrome to the one hue. The concept sites keep their own palettes. Learn buttons, text and
phone layouts from astryx.atmeta.com.

The owner found the quiet white homepage boring, so it was replaced on 2026-12-31. Law firms are the default example
everywhere (`START` in `src/lib/market.ts`). Desktop and phone share the markup but each has its own layout, switched at 1000px.
- **Homepage** (`src/components/home/`): Hero (a search types itself, a blade cuts the old site into the new one, their phone
  rings), Win (search, page, what it wins), Layers (a site in five parts), Desks (fifteen jobs, they do three), Steps, Work, Packages, FAQ, booking card.
- **Trade pages** (`src/app/(site)/[industry]`), **pricing** (`/pricing`, plan builder), **booking** (`/book`, taste questions, then a time).
- The trade is one menu, never a row of tabs. A typed name that says the trade ("Marlow Electric") picks it.
- Questions stay closed as underlined text and open in a window (`Asks.tsx`).
- What a visitor chooses (sites they like, colours, package) lives in `src/lib/brief.ts` and is sent as notes with the booking.
- Packages live in `src/lib/packages.ts`. No price is shown: "Priced after your free call". The owner confirmed the contents of all three packages on 2026-12-31.
- Pictures of the example sites are in `public/shots/`. The `-blank` copies have no name, so a typed one can be set there
  (`Shot.tsx`, positions in `src/lib/words.ts`). Take them again if a concept site's header changes.
- No longer used, left in place: `Studio.tsx`, `Studio.module.css`, and `MarketBefore`, `MarketApp`, `MarketAudit`, `MarketBook` in `Market.tsx`.

Avoid: stock photos, eyebrow labels, all caps labels, arrows in buttons, middle dots, single coloured words in headlines,
the logo used as a step marker. No dashes or hyphens in visible copy.

Honesty rule: each concept carries one short "Concept project" label. The owner does not want the copy to dwell on
the businesses being invented, so do not add "invented", "fictional" or "made up". Never call them clients. No invented clients, reviews, results or numbers.

Why these eleven industries (researched 2026-12-31): the five added ones pair demand with project value. Dental $4,000 to
$8,000, med spas $4,000 to $9,000, auto repair $2,000 to $4,000 with 44% having no site, restaurants $1,500 to $3,000
(leadsbylocation.com, updated Dec 2026, from its own searches). BLS 2025 to 2035: health care and professional, scientific
and technical services lead job growth. Next candidates: roofing, real estate.

## What was built
1. Concept sites in `src/concepts/`, each a React component taking `name`, styled with CSS modules and container queries
   so it works in a browser frame, a phone frame and full screen. Own typeface each (next/font, `preload: false`):
   - law, Halden & Osei, Besley, pale lilac and aubergine: "What happened?" situation picker with first steps
   - renovation, Brae & Joist, Familjen Grotesk: SVG kitchen elevation, choose cabinets, counter, tile, live budget range
   - plumbing, Pennywhistle Plumbing, Bricolage Grotesque: cutaway house, press a fixture to trace its pipe
   - electrical, Halfmoon Electric, Big Shoulders: breaker panel lights a house at night, 100 amp load meter
   - hvac, Evenkeel Air, Lexend: thermostat dial changes the page from heating to tune ups to cooling
   - landscaping, Moss & Meridian, Young Serif: planting plan that changes with the four seasons
   - dental, Plumcourt Dental, Fredoka: press the tooth, get urgency, tonight's care, your share after insurance, a time
   - medspa, Ondine Skin Studio, Tenor Sans: pick the event date, see which treatments still fit and which aren't safe
   - restaurant, Robin & Rye, Caprasimo and Figtree: seat guests with diets, the menu answers for the table, then book
   - tech, Samefold, Schibsted Grotesk: really finds duplicate customers in a pasted list (`dedupe.ts`), in the browser
   - auto, Ninepin Auto, Saira: play the noise (`sounds.ts`, Web Audio), get cause, safe to drive, price, drop off
   Each one solves the thing that stops that trade's customer from calling. Open times are real dates from `time.ts`,
   and every "send" asks for a phone number (`Reach` in `shared.tsx`).
2. Phone apps in `src/apps/`: crew jobs (trades), case portal (law), site diary (renovation), tonight's book
   (restaurant), patient app (dental and med spa), repair approvals (auto), accounts that need a call (tech).
3. Pages: `/`, `/[industry]` for the eleven slugs, `/websites`, `/apps`, `/work`, `/live/[key]` (noindex), `/audit`,
   `/book`, `/start`, `/start/[industry]` (ad landing pages, no menu, short form, noindex), `/start/thanks`, `/privacy`.
4. `/api/audit`: take an industry so trades are not scored on law firm checks. The answer opens under the form in a panel
   of fixed height that scrolls inside (`.verdict`), so the page never grows long.
   `Timeline.tsx` is the draggable "first call to launch" line. One number, 0 to 4, drives the whole scene.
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
- `/book` asks one question at a time (`src/components/site/Questions.tsx`), beside the calendar or, when storage is not
  configured, on its own. Without the calendar the answers go to `/api/inquiry`, so `LEAD_NOTIFY_EMAIL` must be set.
- `vercel.json` daily cron calling `/api/keepalive`, which runs a real query so the free project is not paused.
  Protect it with `CRON_SECRET`.
