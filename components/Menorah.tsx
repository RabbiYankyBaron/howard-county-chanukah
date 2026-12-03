'use client';

import { useEffect, useState } from 'react';
import { candlesLit } from '@/lib/chanukah';

/**
 * Chabad chanukiah — STRAIGHT, DIAGONAL branches (per the Rambam / the Rebbe's ruling,
 * not curved). All eight arms radiate from a single node on the central stem; the shamash
 * is that same central stem extended straight up (raised, never floating). Candle cups
 * align in a row. Lights `force` candles, else the number lit "tonight" (filled right→left).
 */
export default function Menorah({ force }: { force?: number }) {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    if (typeof force === 'number') {
      setLit(force);
      return;
    }
    setLit(candlesLit());
  }, [force]);

  const CX = 180; // center x
  const ROW_Y = 66; // branch candle-cup row
  const SP = 30; // horizontal spacing between arms
  const NODE_Y = 156; // single convergence node on the stem
  const BASE_Y = 200;
  const SHAMASH_Y = ROW_Y; // shamash cup sits in the row, grounded on the stem (taller candle sets it apart)

  // 8 branch candle x-positions, ordered right→left for lighting fill.
  const branchXs = [CX + 4 * SP, CX + 3 * SP, CX + 2 * SP, CX + 1 * SP, CX - 1 * SP, CX - 2 * SP, CX - 3 * SP, CX - 4 * SP];

  return (
    <svg
      viewBox="0 0 360 240"
      className="w-full max-w-lg mx-auto drop-shadow-[0_0_34px_rgba(255,194,75,0.28)]"
      role="img"
      aria-label={`Chanukah menorah with ${lit} of 8 candles lit`}
    >
      <defs>
        <radialGradient id="flame" cx="50%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#fff6d6" />
          <stop offset="45%" stopColor="#ffc24b" />
          <stop offset="100%" stopColor="#ff7a2f" />
        </radialGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe08a" />
          <stop offset="55%" stopColor="#ffc24b" />
          <stop offset="100%" stopColor="#c9850f" />
        </linearGradient>
      </defs>

      {/* Straight diagonal arms + central stem — all meeting at a single node */}
      <g stroke="url(#gold)" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {branchXs.map((x) => (
          <path key={`arm-${x}`} d={`M ${CX} ${NODE_Y} L ${x} ${ROW_Y}`} />
        ))}
        {/* Central stem = node up through the shamash cup, and node down to the base */}
        <path d={`M ${CX} ${SHAMASH_Y} L ${CX} ${BASE_Y - 4}`} strokeWidth="6" />
      </g>

      {/* Convergence node */}
      <circle cx={CX} cy={NODE_Y} r="5" fill="url(#gold)" />

      {/* Base */}
      <g fill="url(#gold)">
        <rect x={CX - 16} y={BASE_Y - 8} width="32" height="9" rx="3" />
        <rect x={CX - 30} y={BASE_Y + 1} width="60" height="10" rx="4" />
        <rect x={CX - 46} y={BASE_Y + 11} width="92" height="12" rx="5" />
      </g>

      {/* Candle cups */}
      <g fill="url(#gold)">
        {branchXs.map((x) => (
          <rect key={`cup-${x}`} x={x - 6} y={ROW_Y - 4} width="12" height="6" rx="2" />
        ))}
        <rect x={CX - 6} y={SHAMASH_Y - 4} width="12" height="6" rx="2" />
      </g>

      {/* Branch candles + flames (lit fills right→left) */}
      {branchXs.map((x, i) => (
        <Candle key={`c-${x}`} x={x} cupY={ROW_Y - 4} lit={i < lit} delay={i * 0.16} />
      ))}
      {/* Shamash — always lit, raised and taller */}
      <Candle x={CX} cupY={SHAMASH_Y - 4} lit tall delay={0} />
    </svg>
  );
}

function Candle({ x, cupY, lit, tall, delay }: { x: number; cupY: number; lit: boolean; tall?: boolean; delay: number }) {
  const h = tall ? 38 : 22;
  const top = cupY - h;
  return (
    <g>
      <rect x={x - 3.5} y={top} width="7" height={h} rx="2.5" fill="#fdf8ef" opacity="0.95" />
      <rect x={x - 0.6} y={top - 3} width="1.2" height="3" fill="#6b5a3a" />
      {lit && (
        <g className="animate-flicker" style={{ transformOrigin: `${x}px ${top - 5}px`, animationDelay: `${delay}s` }}>
          <circle cx={x} cy={top - 7} r="10" fill="url(#flame)" opacity="0.32" />
          <path
            d={`M${x} ${top - 18} C ${x + 5.5} ${top - 10}, ${x + 4.5} ${top - 1}, ${x} ${top - 2} C ${x - 4.5} ${top - 1}, ${x - 5.5} ${top - 10}, ${x} ${top - 18} Z`}
            fill="url(#flame)"
          />
          <circle cx={x} cy={top - 6} r="1.8" fill="#fff6d6" />
        </g>
      )}
    </g>
  );
}
