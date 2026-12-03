'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { DONATE_URL } from '@/lib/site';
import MenorahIcon from '@/components/MenorahIcon';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Events' },
  { href: '/houses', label: 'Chanukah Houses' },
  { href: '/about', label: 'About' },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-night-950/90 backdrop-blur-md shadow-lg border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-glow to-spark shadow-glow">
            <MenorahIcon className="h-6 w-6 text-night-900" />
          </span>
          <span className="font-display text-lg md:text-xl font-bold tracking-tight text-white leading-tight">
            Howard County <span className="text-glow-gradient">Chanukah</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  active ? 'text-glow' : 'text-white/75 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="btn-glow ml-2 !px-5 !py-2.5 text-sm">
            Donate
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span className={`block h-0.5 w-6 bg-white transition-all ${open ? 'translate-y-2 rotate-45' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block h-0.5 w-6 bg-white transition-all ${open ? '-translate-y-2 -rotate-45' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-night-950/97 backdrop-blur-md border-t border-white/10">
          <div className="container-x py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-4 py-3 rounded-xl text-base font-semibold ${
                  pathname === item.href ? 'text-glow bg-white/5' : 'text-white/80'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="btn-glow mt-2 w-full">
              Donate
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
