import type { Metadata } from 'next';
import EventCard from '@/components/EventCard';
import { EVENTS } from '@/lib/events';
import { chanukahDayFor, parseMDY, formatLongDate } from '@/lib/chanukah';
import { CHANUKAH_DATES } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Events',
  description: `Every Howard County Chanukah event, ${CHANUKAH_DATES}. Public menorah lightings, parties, and family celebrations.`,
};

function sortKey(dateStr: string, time: string): number {
  const d = parseMDY(dateStr);
  if (!d) return 0;
  // parse "4:15 PM"
  const tm = time.match(/(\d{1,2}):(\d{2})/); // first time in the string (handles ranges)
  const mer = time.match(/(AM|PM)/i); // first meridiem in the string
  let h = tm ? Number(tm[1]) % 12 : 12;
  const min = tm ? Number(tm[2]) : 0;
  if (mer && /PM/i.test(mer[1])) h += 12;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, min).getTime();
}

export default function EventsPage() {
  const sorted = [...EVENTS].sort((a, b) => sortKey(a.date, a.time) - sortKey(b.date, b.time));

  // group by date
  const groups: { date: string; day: number | null; events: typeof EVENTS }[] = [];
  for (const e of sorted) {
    const last = groups[groups.length - 1];
    if (last && last.date === e.date) last.events.push(e);
    else groups.push({ date: e.date, day: chanukahDayFor(e.date), events: [e] });
  }

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-80" />
        <div className="absolute inset-0 starfield opacity-50" />
        <div className="container-x relative pt-36 pb-16 md:pt-44 md:pb-20 text-center">
          <span className="section-label justify-center">{CHANUKAH_DATES}</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            The <span className="text-glow-gradient">full schedule</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-cream/70 text-balance">
            Eight nights, celebrations across the county. Find a lighting or party near you and RSVP.
          </p>
        </div>
      </section>

      {/* Groups */}
      <section className="pb-24">
        <div className="container-x space-y-14">
          {groups.map((group) => (
            <div key={group.date}>
              <div className="mb-6 flex items-center gap-4">
                {group.day && (
                  <span className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-glow font-display text-lg font-bold text-night-900 shadow-glow">
                    {group.day}
                  </span>
                )}
                <div>
                  {group.day && (
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-glow">Night {group.day}</p>
                  )}
                  <h2 className="font-display text-2xl font-bold text-white">{formatLongDate(group.date)}</h2>
                </div>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.events.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
