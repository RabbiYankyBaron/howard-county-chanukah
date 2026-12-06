'use client';

import { useEffect, useState } from 'react';
import EventCard from '@/components/EventCard';
import type { ChanukahEvent } from '@/lib/events';
import { eventStartMs, eventEndMs, chanukahDayFor, formatLongDate } from '@/lib/chanukah';

/**
 * Renders upcoming events only (past ones drop off), sorted chronologically.
 * Filters by real client time so it stays correct as the week progresses;
 * initial render uses `nowIso` (build time) to match SSR and avoid hydration mismatch.
 */
export default function EventsList({
  events,
  nowIso,
  limit,
  grouped,
}: {
  events: ChanukahEvent[];
  nowIso: string;
  limit?: number;
  grouped?: boolean;
}) {
  const [now, setNow] = useState(() => new Date(nowIso).getTime());
  useEffect(() => {
    setNow(Date.now());
  }, []);

  let upcoming = events
    .filter((e) => eventEndMs(e.date, e.time) >= now)
    .sort((a, b) => eventStartMs(a.date, a.time) - eventStartMs(b.date, b.time));
  if (limit) upcoming = upcoming.slice(0, limit);

  if (upcoming.length === 0) {
    return (
      <p className="text-center text-cream/60">
        That’s a wrap on this year’s celebrations — thank you for sharing the light! ✨
      </p>
    );
  }

  if (!grouped) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {upcoming.map((e) => (
          <EventCard key={e.id} event={e} />
        ))}
      </div>
    );
  }

  // Group consecutive events by date
  const groups: { date: string; day: number | null; events: ChanukahEvent[] }[] = [];
  for (const e of upcoming) {
    const last = groups[groups.length - 1];
    if (last && last.date === e.date) last.events.push(e);
    else groups.push({ date: e.date, day: chanukahDayFor(e.date), events: [e] });
  }

  return (
    <div className="space-y-14">
      {groups.map((g) => (
        <div key={g.date}>
          <div className="mb-6 flex items-center gap-4">
            {g.day && (
              <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-glow font-display text-lg font-bold text-night-900 shadow-glow">
                {g.day}
              </span>
            )}
            <div>
              {g.day && (
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-glow">Night {g.day}</p>
              )}
              <h2 className="font-display text-2xl font-bold text-white">{formatLongDate(g.date)}</h2>
            </div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {g.events.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
