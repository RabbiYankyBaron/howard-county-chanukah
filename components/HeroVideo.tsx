'use client';

import { useEffect, useRef } from 'react';

/**
 * Full-width hero video. Self-hosted MP4 for reliable muted autoplay + loop.
 * Forces muted + play() on mount so autoplay works across browsers (some browsers
 * drop React's `muted` attribute, which would otherwise block autoplay).
 */
export default function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, []);

  return (
    <video
      ref={ref}
      className="w-full border-y border-glow/25 bg-black"
      autoPlay
      muted
      loop
      playsInline
      controls
      preload="metadata"
      poster="/video/poster.jpg"
    >
      <source src="/video/chanukah.mp4" type="video/mp4" />
    </video>
  );
}
