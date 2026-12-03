import type { Metadata } from 'next';
import Link from 'next/link';
import { DONATE_URL, POWERED_BY, SITE_TAGLINE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Forty years since the first public menorah lighting in Columbia — the story of Chanukah in Howard County. Light belongs in Howard County.',
};

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-glow opacity-80" />
        <div className="absolute inset-0 starfield opacity-50" />
        <div className="container-x relative pt-36 pb-16 md:pt-44 md:pb-20 text-center">
          <span className="section-label justify-center">Our Story</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-white text-balance">
            {SITE_TAGLINE}
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="pb-20">
        <div className="container-x max-w-3xl">
          <div className="space-y-6 text-lg leading-relaxed text-cream/75">
            <p>
              <span className="float-left mr-3 mt-1 font-display text-6xl leading-[0.8] text-glow">F</span>
              orty years ago, a single public menorah was kindled for the first time in Columbia.
              It was a small flame — but it carried a big message: that light, warmth, and Jewish
              pride belong out in the open, shared with everyone.
            </p>
            <p>
              From that one flame, a movement grew. Today Chanukah in Howard County shines through
              multiple Chabad centers and <strong className="text-cream/95">15+ public menorahs</strong>{' '}
              lit across the region — in town centers, senior communities, parks, and libraries,
              from Ellicott City to Columbia, River Hill, Clarksville, and Laurel.
            </p>
            <p>
              Every lighting is a declaration: <em className="text-glow">Light belongs in Howard County.
              Judaism belongs in Howard County.</em> Whether you come for the latkes, the music, the
              gelt, or simply the glow of the candles with neighbors, there’s a place for you.
            </p>
          </div>

          {/* Stat strip */}
          <div className="mt-14 grid grid-cols-3 gap-4 text-center">
            {[
              { n: '40', l: 'Years of light' },
              { n: '15+', l: 'Public menorahs' },
              { n: '8', l: 'Nights of joy' },
            ].map((s) => (
              <div key={s.l} className="card p-6">
                <div className="font-display text-4xl font-bold text-glow-gradient">{s.n}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-cream/55">{s.l}</div>
              </div>
            ))}
          </div>

          <div className="mt-14 rounded-4xl border border-white/10 bg-night-800/50 p-8 text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-glow/80">Powered by</p>
            <p className="mt-2 font-display text-2xl font-bold text-white">{POWERED_BY}</p>
            <p className="mt-3 text-cream/60">
              In partnership with Chabad centers across Howard County.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link href="/events" className="btn-glow">See the Events</Link>
              <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                Support the Lights
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
