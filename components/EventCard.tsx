import Image from 'next/image';
import type { ChanukahEvent } from '@/lib/events';
import { chanukahDayFor, dateBadgeParts, formatLongDate } from '@/lib/chanukah';

export default function EventCard({ event }: { event: ChanukahEvent }) {
  const badge = dateBadgeParts(event.date);
  const day = chanukahDayFor(event.date);
  const mapUrl = event.mapQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapQuery)}`
    : undefined;

  return (
    <article className="card card-hover group flex flex-col overflow-hidden">
      {/* Media */}
      <div className="relative aspect-[16/10] overflow-hidden bg-night-700">
        {event.image ? (
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-royal-600 via-night-700 to-night-900">
            <span className="text-6xl">🪙</span>
          </div>
        )}
        {/* Date badge */}
        <div className="absolute left-4 top-4 flex flex-col items-center rounded-xl bg-night-950/85 px-3 py-1.5 backdrop-blur text-center shadow-lg">
          <span className="text-[0.6rem] font-bold uppercase tracking-wider text-glow">{badge.weekday}</span>
          <span className="font-display text-xl font-bold leading-none text-white">{badge.day}</span>
          <span className="text-[0.6rem] font-semibold uppercase tracking-wider text-cream/60">{badge.month}</span>
        </div>
        {day && (
          <div className="absolute right-4 top-4 rounded-full bg-glow px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-night-900 shadow-glow">
            Night {day}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        {event.tag && (
          <span className="mb-2 self-start rounded-full border border-white/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wider text-cream/60">
            {event.tag}
          </span>
        )}
        <h3 className="font-display text-xl font-bold leading-snug text-white">{event.title}</h3>

        <div className="mt-3 space-y-1.5 text-sm text-cream/70">
          <p className="flex items-center gap-2">
            <span aria-hidden>🕯️</span>
            <span>{formatLongDate(event.date)} · {event.time}</span>
          </p>
          <p className="flex items-start gap-2">
            <span aria-hidden>📍</span>
            {mapUrl ? (
              <a href={mapUrl} target="_blank" rel="noopener noreferrer" className="hover:text-glow transition-colors">
                {event.location}
              </a>
            ) : (
              <span>{event.location}</span>
            )}
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-cream/60">{event.description}</p>

        <div className="mt-5 flex items-center gap-3 pt-1">
          {event.rsvp && (
            <a
              href={event.rsvp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow !px-5 !py-2.5 text-sm"
            >
              RSVP / Details
            </a>
          )}
        </div>
        <p className="mt-3 text-xs text-cream/40">Hosted by {event.host}</p>
      </div>
    </article>
  );
}
