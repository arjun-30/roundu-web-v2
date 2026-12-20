import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// SF Pro on Apple devices (system font); Inter everywhere else, which is close to it.
const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'RoundU. Trusted hands at your door.',
  description: 'Book verified home service providers, fast. Electricians, plumbers, cleaners, mechanics and 5+ more services at your doorstep. Join the waitlist.',
  keywords: ['home services', 'on demand', 'electrician', 'plumber', 'india', 'handyman', 'booking app'],
  authors: [{ name: 'RoundU' }],
  metadataBase: new URL('https://roundu.in'),
  openGraph: {
    title: 'RoundU. Trusted hands at your door.',
    description: 'Book verified home services, fast. Join the waitlist.',
    url: 'https://roundu.in',
    siteName: 'RoundU',
    locale: 'en_IN',
    type: 'website',
  },
  icons: { icon: '/brand/roundu-mark-192.png', apple: '/apple-touch-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body>
        {children}
      </body>
    </html>
  );
}
