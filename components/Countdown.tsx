'use client';

import { useEffect, useState } from 'react';
import { FIRST_CANDLE_ISO, LAST_DAY_ISO, candlesTonight } from '@/lib/chanukah';

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number, now: number): TimeLeft {
  const s = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

export default function Countdown() {
  const [mounted, setMounted] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    setMounted(true);
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const firstCandle = new Date(FIRST_CANDLE_ISO).getTime();
  const lastDay = new Date(LAST_DAY_ISO).getTime();

  // Pre-hydration / SSR: render a stable placeholder.
  if (!mounted) {
    return <CountdownShell label="Counting down to the first candle" />;
  }

  // During Chanukah
  if (now >= firstCandle && now <= lastDay) {
    const lit = candlesTonight(new Date(now));
    return (
      <div className="inline-flex flex-col items-center gap-2 rounded-3xl border border-glow/30 bg-night-900/60 px-8 py-6 backdrop-blur">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-glow">Chag Chanukah Sameach!</p>
        <p className="font-display text-2xl md:text-3xl text-white">
          {lit > 0 ? (
            <>Tonight we light <span className="text-glow-gradient">{lit}</span> {lit === 1 ? 'candle' : 'candles'}</>
          ) : (
            <>Night 1 begins at candle-lighting</>
          )}
        </p>
      </div>
    );
  }

  // After Chanukah
  if (now > lastDay) {
    return (
      <div className="inline-flex flex-col items-center gap-1 rounded-3xl border border-white/15 bg-night-900/60 px-8 py-6 backdrop-blur">
        <p className="font-display text-2xl text-white">Thank you for celebrating with us</p>
        <p className="text-sm text-cream/60">See you next Chanukah ✨</p>
      </div>
    );
  }

  // Before Chanukah — live countdown
  const t = diff(firstCandle, now);
  return (
    <div className="inline-flex flex-col items-center gap-4">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-glow">The first candle is lit in</p>
      <div className="flex items-center gap-3 md:gap-5">
        <Unit value={t.days} label="Days" />
        <Sep />
        <Unit value={t.hours} label="Hours" />
        <Sep />
        <Unit value={t.minutes} label="Min" />
        <Sep />
        <Unit value={t.seconds} label="Sec" />
      </div>
    </div>
  );
}

function Unit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl border border-white/10 bg-night-900/70 backdrop-blur shadow-glow-lg">
        <span className="font-display text-3xl md:text-4xl font-bold tabular-nums text-white">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <span className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream/50">{label}</span>
    </div>
  );
}

function Sep() {
  return <span className="font-display text-2xl md:text-3xl text-glow/70 pb-6">:</span>;
}

function CountdownShell({ label }: { label: string }) {
  return (
    <div className="inline-flex flex-col items-center gap-4">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-glow">{label}</p>
      <div className="flex items-center gap-3 md:gap-5">
        {['Days', 'Hours', 'Min', 'Sec'].map((l, i) => (
          <div key={l} className="flex items-center gap-3 md:gap-5">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-2xl border border-white/10 bg-night-900/70 shadow-glow-lg">
                <span className="font-display text-3xl md:text-4xl font-bold text-white/40">––</span>
              </div>
              <span className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-cream/50">{l}</span>
            </div>
            {i < 3 && <span className="font-display text-2xl md:text-3xl text-glow/70 pb-6">:</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
