import type { Metadata } from 'next';
import { HOUSES } from '@/lib/events';
import { CONTACT_EMAIL, CONTACT_NAME, CONTACT_PHONE } from '@/lib/site';
import MenorahIcon from '@/components/MenorahIcon';

export const metadata: Metadata = {
  title: 'Chanukah Houses',
  description:
    'Visit the River Hill and Ellicott City Chanukah Houses for nightly menorah lightings, latkes, and community — plus free Chanukah kits for anyone who needs one.',
};

export default function HousesPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-80" />
        <div className="absolute inset-0 starfield opacity-50" />
        <div className="container-x relative pt-36 pb-16 md:pt-44 md:pb-20 text-center">
          <span className="section-label justify-center">Drop In & Celebrate</span>
          <h1 className="font-display text-5xl md:text-6xl font-bold text-white">
            Chanukah <span className="text-glow-gradient">Houses</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-cream/70 text-balance">
            Warm, welcoming spots to light the menorah, enjoy latkes and dreidels, and celebrate the
            Festival of Lights with neighbors — all eight nights.
          </p>
        </div>
      </section>

      {/* Houses */}
      <section className="pb-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {HOUSES.map((house) => (
            <div key={house.name} className="card p-8 md:p-10 flex flex-col">
              <span className="text-4xl">🏠</span>
              <h2 className="mt-4 font-display text-2xl font-bold text-white">{house.name}</h2>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-glow/80">
                {house.neighborhood}
              </p>
              <p className="mt-4 flex-1 leading-relaxed text-cream/65">{house.blurb}</p>

              <dl className="mt-6 space-y-2 text-sm">
                <div className="flex gap-2">
                  <dt className="text-cream/45">📍 Address:</dt>
                  <dd className="text-cream/80">
                    {house.mapQuery ? (
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(house.mapQuery)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-glow transition-colors"
                      >
                        {house.address}
                      </a>
                    ) : (
                      house.address ?? 'Coming soon — contact us for details'
                    )}
                  </dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-cream/45">🕯️ Hours:</dt>
                  <dd className="text-cream/80">{house.hours ?? 'Nightly during Chanukah — details coming soon'}</dd>
                </div>
              </dl>

              {house.facebook && (
                <a
                  href={house.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-royal mt-6 self-start !px-5 !py-2.5 text-sm"
                >
                  Times & photos on Facebook →
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Free kit CTA */}
      <section className="pb-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-4xl border border-glow/25 bg-gradient-to-br from-royal-600/40 via-night-800 to-night-900 p-10 md:p-14 text-center">
            <div className="absolute inset-0 starfield opacity-40" />
            <div className="relative">
              <MenorahIcon className="mx-auto h-11 w-11 text-glow" />
              <h2 className="mt-4 font-display text-3xl font-bold text-white">Free Chanukah Kits</h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/70 text-balance">
                Don’t have your own menorah? Reach out to the directors of your local Chabad to receive
                a full Chanukah kit and guide — so every home in Howard County can glow this Chanukah.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3">
                <a href={`mailto:${CONTACT_EMAIL}`} className="btn-glow">
                  Request a Kit
                </a>
                <p className="text-sm text-cream/55">
                  {CONTACT_NAME} ·{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-glow hover:underline">{CONTACT_EMAIL}</a>
                  {' '}·{' '}
                  <a href={`tel:${CONTACT_PHONE.replace(/[^0-9]/g, '')}`} className="text-glow hover:underline">{CONTACT_PHONE}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
