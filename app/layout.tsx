import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans } from 'next/font/google';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-plus-jakarta-sans',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Realto — Find a Home That Suits Your Lifestyle',
  description:
    'Discover distinctive homes to buy, rent, or sell across Florida, New York City, San Francisco, and California with interactive neighborhood search and private advisory.',
  openGraph: {
    title: 'Realto — Find a Home That Suits Your Lifestyle',
    description:
      'Discover distinctive homes to buy, rent, or sell across Florida, New York City, San Francisco, and California with interactive neighborhood search and private advisory.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Realto — Find a Home That Suits Your Lifestyle',
    description:
      'Discover distinctive homes to buy, rent, or sell across premier US residential regions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
    >
      <body className="antialiased selection:bg-amber-200/70 selection:text-stone-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
