import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const display = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.howardcountychanukah.com'),
  title: {
    default: 'Howard County Chanukah 2026 | Celebrate the Festival of Lights',
    template: '%s | Howard County Chanukah',
  },
  description:
    'Light up Howard County with joy, festivity, and Jewish pride for all eight nights of Chanukah. Public menorah lightings, parties, and celebrations across the county — Dec 4–12, 2026. Powered by Chabad Lubavitch of Howard County.',
  keywords: [
    'Howard County Chanukah',
    'Chanukah 2026',
    'Hanukkah Howard County',
    'menorah lighting',
    'Chabad Lubavitch of Howard County',
    'Columbia MD Chanukah',
    'Ellicott City Chanukah',
    'Festival of Lights',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.howardcountychanukah.com',
    siteName: 'Howard County Chanukah',
    title: 'Howard County Chanukah 2026',
    description:
      'Celebrate all eight nights of Chanukah across Howard County — Dec 4–12, 2026.',
    images: [
      { url: '/og.png', width: 1200, height: 630, alt: 'Howard County Chanukah 2026' },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Howard County Chanukah 2026',
    description:
      'Celebrate all eight nights of Chanukah across Howard County — Dec 4–12, 2026.',
    images: ['/og.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-night-950">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
