// Chanukah 5787 / 2026 — Howard County, Maryland
// First candle: Friday, Dec 4, 2026 (lit before Shabbat candle-lighting, 4:26 PM ET).
// Eighth candle: Friday, Dec 11, 2026.  Zot Chanukah (final day): Saturday, Dec 12, 2026.

export const FIRST_CANDLE_ISO = '2026-12-04T16:26:00-05:00';
export const LAST_DAY_ISO = '2026-12-12T23:59:00-05:00';

// Approx. lighting moment for each of the 8 nights (local ET).
// Night 1 and night 8 fall on Fridays — lit before Shabbat candles.
export const NIGHT_LIGHTINGS_ISO: string[] = [
  '2026-12-04T16:26:00-05:00', // Night 1 — Fri (pre-Shabbat)
  '2026-12-05T17:45:00-05:00', // Night 2 — Sat (after Shabbat)
  '2026-12-06T17:00:00-05:00', // Night 3 — Sun
  '2026-12-07T17:00:00-05:00', // Night 4 — Mon
  '2026-12-08T17:00:00-05:00', // Night 5 — Tue
  '2026-12-09T17:00:00-05:00', // Night 6 — Wed
  '2026-12-10T17:00:00-05:00', // Night 7 — Thu
  '2026-12-11T16:25:00-05:00', // Night 8 — Fri (pre-Shabbat)
];

/** How many candles are lit at the given moment (0–8). */
export function candlesLit(now: Date = new Date()): number {
  let count = 0;
  for (const iso of NIGHT_LIGHTINGS_ISO) {
    if (now.getTime() >= new Date(iso).getTime()) count += 1;
  }
  return count;
}

/** Chanukah day (1–8) for a MM/DD/YYYY date string, or null if outside Chanukah. */
export function chanukahDayFor(dateStr: string): number | null {
  const d = parseMDY(dateStr);
  if (!d) return null;
  const first = new Date('2026-12-04T00:00:00-05:00');
  const day0 = Date.UTC(first.getFullYear(), first.getMonth(), first.getDate());
  const dd = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
  const diff = Math.round((dd - day0) / 86_400_000);
  if (diff < 0 || diff > 7) return diff === 8 ? 8 : null; // Dec 12 counts as day 8
  return diff + 1;
}

/** Parse "MM/DD/YYYY" or "M/D/YYYY" into a Date (local midnight). */
export function parseMDY(s: string): Date | null {
  const m = s.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const [, mm, dd, yyyy] = m;
  return new Date(Number(yyyy), Number(mm) - 1, Number(dd));
}

const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/** "Friday, December 4" */
export function formatLongDate(dateStr: string): string {
  const d = parseMDY(dateStr);
  if (!d) return dateStr;
  return `${WEEKDAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

/** "Fri" / "Dec" / "4" for compact date badges. */
export function dateBadgeParts(dateStr: string): { weekday: string; month: string; day: string } {
  const d = parseMDY(dateStr);
  if (!d) return { weekday: '', month: '', day: dateStr };
  return {
    weekday: WEEKDAYS[d.getDay()].slice(0, 3),
    month: MONTHS[d.getMonth()].slice(0, 3),
    day: String(d.getDate()),
  };
}
