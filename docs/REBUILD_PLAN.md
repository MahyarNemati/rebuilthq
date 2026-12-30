# Rebuilth rebuild: plan and status

Goal: turn "Rebuilth for Lawyers" into Rebuilth, a website and app development company, with one deep
page per industry, working concept projects, and a calendar where prospects book a call.

This branch is mid rebuild. The site does not compile until `src/app/page.tsx` and `layout.tsx` are rewritten.

## Done
- Next 16.5, React 19, ESLint 9 flat config. Unused bullmq, next-auth, ioredis removed. `npm audit --omit=dev` is clean.
- Old law homepage moved to `src/legacy/` (excluded from build). Ask the owner before deleting it.
- `src/lib/site.ts`, `src/lib/industries.ts` (all copy for six industry pages and the concept businesses).
- `src/app/globals.css` design tokens, `src/components/site/Logo.tsx` new mark.
- `nodemailer` installed, not used yet.

## Problems found in the live site
- `hello@rebuilthq.com` is shown publicly, but rebuilthq.com belongs to an unrelated chiropractic clinic. Remove every
  use (`src/app/book/page.tsx`, `src/lib/booking.ts`, `public/llms.txt`, `public/widget.js` host). The address now comes
  from `NEXT_PUBLIC_CONTACT_EMAIL` and is hidden when unset.
- `/api/inquiry` answers success even when no email or webhook delivered the lead. It must report failure honestly.
- `src/lib/auth.ts` allows everyone when `ADMIN_API_KEY` is unset. Make it fail closed.
- Old booking code: end time can be 10:60, past slots judged in server time, two people can take one slot, claims an email
  was sent when none was, unescaped text in the .ics file. Rewrite it.
- Branch `claude/determined-shannon-3i3gmo` holds unmerged SMTP delivery for the form. Bring that delivery code over.

## Design direction
Swiss: pure white, black, one family (Archivo with its width axis), visible 12 column grid, left aligned, square corners.
Colour is information. Utility crews mark the ground by colour before digging: red power, blue water, yellow gas, pink
survey, green drains, orange communications. Each industry uses its colour, law uses purple (its academic colour), and
Rebuilth uses orange. `data-mark="<industry key>"` anywhere on a page sets `--mark` for the page and the logo's leg.

Signature: in the hero, type a business name and pick a trade, and a live concept site rebuilds with that name.
Everything else stays quiet. Avoid: dark hero with lime button, stock photos, card grids, eyebrow labels, all caps
labels, arrows in buttons, middle dots, single coloured words in headlines. No dashes or hyphens in visible copy.

Honesty rule: concept businesses are always labelled "Concept project". No invented clients, reviews, results or numbers.

## To build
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
