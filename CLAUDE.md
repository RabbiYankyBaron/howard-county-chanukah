# Howard County Chanukah — site guide

Next.js 14 (App Router) + Tailwind site for **Howard County Chanukah**, the county-wide
Chanukah celebration powered by **Chabad of Ellicott City** (in partnership with Chabad
Lubavitch of Howard County, CYP Columbia, Chabad of Greater Laurel, and others).

This is a **rebuild** of the previous Squarespace site at `howardcountychanukah.com`,
as a modern custom site deployed like the other sites (GitHub → Netlify).

## Stack & deploy
- Next.js `14.2.5`, React 18, TypeScript, Tailwind CSS. `@netlify/plugin-nextjs` for hosting.
- `netlify.toml`: `command = "npm run build"`, `publish = ".next"`.
- Repo `RabbiYankyBaron/howard-county-chanukah` → Netlify.
- **Deploy = `git push origin main`** once Netlify CD is linked. **One push per change set.**
- The live domain stays on **Squarespace** until the team explicitly cuts it over.

## Design system — "Festival of Lights"
- Dark, candle-glow theme. Palette in `tailwind.config.ts`: `night` (midnight blue, base),
  `glow` (candle gold, primary accent), `spark` (ember orange), `royal` (Chabad blue), `cream`.
- Fonts: Inter (body) + Playfair Display (`font-display`, elegant serif) via `next/font`.
- Utility classes in `app/globals.css`: `.btn-glow`, `.btn-outline-light`, `.btn-royal`,
  `.card` / `.card-hover`, `.section-label`, `.section-title`, `.divider-glow`,
  `.text-glow-gradient`, `.hero-glow`, `.starfield`, `.container-x`.

## Page map
| File | Route | Notes |
|---|---|---|
| `app/page.tsx` | `/` | Hero + countdown + animated menorah, featured events, houses/about teasers, menorah-kit CTA |
| `app/events/page.tsx` | `/events` | All events grouped by Night (1–8), sorted by date/time |
| `app/houses/page.tsx` | `/houses` | River Hill + Ellicott City Chanukah Houses, free-kit CTA |
| `app/about/page.tsx` | `/about` | "40 years / single flame" story, stats |

## Data & logic
- `lib/events.ts` — `EVENTS[]` (the 8 Chanukah-window events, Dec 4–12 2026) + `HOUSES[]`.
  Sourced from the Chabad of Ellicott City master events spreadsheet. Each event has an RSVP link.
- `lib/chanukah.ts` — Chanukah 2026 dates, `candlesLit()`, `chanukahDayFor()`, date formatting.
  First candle target: `2026-12-04T16:26:00-05:00` (pre-Shabbat candle-lighting, per Chabad zmanim).
- `lib/site.ts` — site-wide constants (donate URL, contact, social).

## Components
- `Header`, `Footer` — nav + site chrome.
- `Countdown` (client) — live countdown to first candle; switches to "tonight we light N candles"
  during Chanukah, and a thank-you after.
- `Menorah` (client) — SVG chanukiah; lights `candlesLit()` candles (or `force={n}`).
- `EventCard` — event card with date/night badge, image, map link, RSVP button.

## TODO / confirm with the team
- **`DONATE_URL`** in `lib/site.ts` — confirm exact Chabad of Ellicott City donate link.
- **Chanukah House addresses + hours** in `lib/events.ts` (`HOUSES`) — currently placeholders.
- **Social links** in `lib/site.ts` — confirm Facebook/Instagram handles.
- Merch / Albums / Resources sections from the old site are **not yet ported** — add if wanted.
- Gelt Drop event has no flyer image (Facebook link) — uses a gold-coin placeholder.

## Images — reuse, don't re-upload
Event flyers live in `public/images/events/` and are referenced as `/images/events/NAME.ext`.
Downloaded from the source Chabad sites. `next/image` optimizes them on Netlify.
