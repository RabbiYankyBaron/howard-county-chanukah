import type { Metadata } from 'next';
import EventsList from '@/components/EventsList';
import { EVENTS } from '@/lib/events';
import { CHANUKAH_DATES } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Events',
  description: `Every Howard County Chanukah event, ${CHANUKAH_DATES}. Public menorah lightings, parties, and family celebrations.`,
};

export default function EventsPage() {
  const nowIso = new Date().toISOString();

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

      {/* Upcoming events, grouped by night */}
      <section className="pb-24">
        <div className="container-x">
          <EventsList events={EVENTS} nowIso={nowIso} grouped />
        </div>
      </section>
    </>
  );
}
