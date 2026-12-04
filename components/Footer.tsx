import Link from 'next/link';
import {
  SITE_NAME,
  CHANUKAH_DATES,
  DONATE_URL,
  CONTACT_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE,
  ADDRESS,
  POWERED_BY,
  SOCIAL,
} from '@/lib/site';
import MenorahIcon from '@/components/MenorahIcon';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-night-950">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-glow to-spark shadow-glow">
                <MenorahIcon className="h-6 w-6 text-night-900" />
              </span>
              <span className="font-display text-xl font-bold text-white">{SITE_NAME}</span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/60">
              Lighting up Howard County with joy, festivity, and Jewish pride for all eight nights of
              Chanukah. {CHANUKAH_DATES}.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.2em] text-glow/80">
              Powered by {POWERED_BY}
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Explore</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/60">
              <li><Link href="/events" className="hover:text-glow transition-colors">All Events</Link></li>
              <li><Link href="/houses" className="hover:text-glow transition-colors">Chanukah Houses</Link></li>
              <li><Link href="/about" className="hover:text-glow transition-colors">About</Link></li>
              <li>
                <a href={DONATE_URL} target="_blank" rel="noopener noreferrer" className="hover:text-glow transition-colors">
                  Donate
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">Get in Touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/60">
              <li>{CONTACT_NAME}</li>
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-glow transition-colors">
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${CONTACT_PHONE.replace(/[^0-9]/g, '')}`} className="hover:text-glow transition-colors">
                  {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-glow transition-colors"
                >
                  {ADDRESS}
                </a>
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href={SOCIAL.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-cream/50 hover:text-glow transition-colors">
                Facebook
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-cream/50 hover:text-glow transition-colors">
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-cream/40">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</p>
          <p>Wishing you a bright and joyous Chanukah ✨</p>
        </div>
      </div>
    </footer>
  );
}
