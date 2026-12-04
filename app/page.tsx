import Link from 'next/link';
import Countdown from '@/components/Countdown';
import EventCard from '@/components/EventCard';
import { EVENTS } from '@/lib/events';
import { CHANUKAH_DATES, DONATE_URL, SITE_TAGLINE } from '@/lib/site';
import MenorahIcon from '@/components/MenorahIcon';

export default function HomePage() {
  const featured = EVENTS.filter((e) => e.featured).slice(0, 4);

  return (
    <>
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute inset-0 starfield opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-night-950" />

        <div className="container-x relative pt-36 pb-20 md:pt-44 md:pb-24 text-center">
          <p className="animate-fade-in inline-flex items-center gap-2 rounded-full border border-glow/30 bg-night-900/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-glow backdrop-blur">
            <MenorahIcon className="h-4 w-4 text-glow" /> {CHANUKAH_DATES}
          </p>

          <h1 className="animate-slide-up mt-6 font-display text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white text-balance">
            Howard County
            <br />
            <span className="text-glow-gradient">Chanukah</span>
          </h1>

          <p className="animate-slide-up mx-auto mt-6 max-w-2xl text-lg md:text-xl leading-relaxed text-cream/75 text-balance">
            Light up the county with joy, festivity, and Jewish pride for all eight nights.
            Public menorah lightings, parties, and celebrations for every age — all are welcome.
          </p>

          {/* Hero video — full width across the page, autoplay muted + looping */}
          <div className="animate-fade-in relative left-1/2 mt-12 w-screen -translate-x-1/2">
            <div className="aspect-video w-full overflow-hidden border-y border-glow/25 bg-black">
              <iframe
                src="https://www.youtube-nocookie.com/embed/Ay8U89aJcfk?autoplay=1&mute=1&loop=1&playlist=Ay8U89aJcfk&playsinline=1&rel=0&modestbranding=1&controls=1"
                title="Howard County Chanukah"
                className="h-full w-full"
                allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* Countdown */}
          <div className="animate-fade-in">
            <Countdown />
          </div>

          {/* CTAs */}
          <div className="animate-slide-up mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link href="/events" className="btn-glow">
              See All Events
            </Link>
            <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              Donate
            </a>
          </div>
        </div>
      </section>

      {/* ===== FEATURED EVENTS ===== */}
      <section className="relative py-20 md:py-24">
        <div className="container-x">
          <div className="flex flex-col items-center text-center">
            <span className="section-label">Eight Nights of Light</span>
            <h2 className="section-title">Celebrations across the county</h2>
            <div className="divider-glow mx-auto" />
            <p className="max-w-2xl text-cream/60">
              From ice skating to gelt drops to cozy house parties — there’s a way for everyone to
              celebrate Chanukah this year.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/events" className="btn-outline-light">
              View the full schedule →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CHANUKAH HOUSES + ABOUT ===== */}
      <section className="relative py-10 md:py-16">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {/* Houses */}
          <div className="card p-8 md:p-10 flex flex-col">
            <span className="text-3xl">🏠</span>
            <h3 className="mt-4 font-display text-2xl font-bold text-white">Chanukah Houses</h3>
            <p className="mt-3 flex-1 text-cream/65 leading-relaxed">
              Drop by the <strong className="text-cream/90">River Hill</strong> and{' '}
              <strong className="text-cream/90">Ellicott City</strong> Chanukah Houses for nightly
              lightings, latkes, dreidels, and the warmth of community through all eight nights.
            </p>
            <Link href="/houses" className="mt-6 inline-flex items-center gap-1 font-semibold text-glow hover:gap-2 transition-all">
              Visit a Chanukah House →
            </Link>
          </div>

          {/* About / story */}
          <div className="card p-8 md:p-10 flex flex-col">
            <span className="text-3xl">✨</span>
            <h3 className="mt-4 font-display text-2xl font-bold text-white">{SITE_TAGLINE}</h3>
            <p className="mt-3 flex-1 text-cream/65 leading-relaxed">
              Forty years ago, a single public menorah was lit in Columbia. Today that flame has grown
              into 15+ public menorahs and a county-wide celebration. Light belongs in Howard County.
            </p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-1 font-semibold text-glow hover:gap-2 transition-all">
              Read our story →
            </Link>
          </div>
        </div>
      </section>

      {/* ===== MENORAH KIT CTA ===== */}
      <section className="relative py-20 md:py-24">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-4xl border border-glow/25 bg-gradient-to-br from-royal-600/40 via-night-800 to-night-900 p-10 md:p-16 text-center">
            <div className="absolute inset-0 starfield opacity-40" />
            <div className="relative">
              <span className="text-4xl">🕯️</span>
              <h2 className="mt-4 font-display text-3xl md:text-4xl font-bold text-white text-balance">
                Don’t have a menorah?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-cream/70 text-balance">
                Reach out and we’ll get a <strong className="text-cream/95">free Chanukah kit</strong> —
                menorah, candles, and a how-to guide — into your hands so you can light up all eight nights.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link href="/houses" className="btn-glow">
                  Get a Free Menorah Kit
                </Link>
                <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                  Sponsor the Lights
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
