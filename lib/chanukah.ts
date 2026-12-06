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

/** How many candles we light "tonight" — by calendar date in ET (anticipatory). */
export function candlesTonight(now: Date = new Date()): number {
  const today = now.toLocaleDateString('en-CA', { timeZone: 'America/New_York' }); // YYYY-MM-DD
  const nights = [
    '2026-12-04', '2026-12-05', '2026-12-06', '2026-12-07',
    '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11',
  ];
  return nights.filter((d) => d <= today).length;
}

// --- Event time parsing (times are Eastern; December 2026 is EST, -05:00) ---

type HM = { h: number; min: number };

function parseTimeRange(timeStr: string): { start: HM; end: HM | null } {
  const toks = Array.from((timeStr || '').matchAll(/(\d{1,2}):(\d{2})\s*(AM|PM)?/gi));
  if (!toks.length) return { start: { h: 12, min: 0 }, end: null };
  const mers = toks.map((t) => (t[3] ? t[3].toUpperCase() : null));
  const fallback = mers.filter(Boolean).pop() || 'PM';
  const conv = (t: RegExpMatchArray, mer: string | null): HM => {
    let h = Number(t[1]) % 12;
    if ((mer || fallback) === 'PM') h += 12;
    return { h, min: Number(t[2]) };
  };
  return {
    start: conv(toks[0], mers[0]),
    end: toks[1] ? conv(toks[1], mers[1]) : null,
  };
}

function isoEST(d: Date, h: number, min: number): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(h)}:${p(min)}:00-05:00`;
}

/** Absolute start time (ms) of an event, interpreting its time as Eastern. */
export function eventStartMs(dateStr: string, timeStr: string): number {
  const d = parseMDY(dateStr);
  if (!d) return 0;
  const r = parseTimeRange(timeStr);
  return new Date(isoEST(d, r.start.h, r.start.min)).getTime();
}

/** Absolute end time (ms): parsed range end, else start + 2.5h. */
export function eventEndMs(dateStr: string, timeStr: string): number {
  const d = parseMDY(dateStr);
  if (!d) return 0;
  const r = parseTimeRange(timeStr);
  if (r.end) return new Date(isoEST(d, r.end.h, r.end.min)).getTime();
  return eventStartMs(dateStr, timeStr) + 2.5 * 3600 * 1000;
}
