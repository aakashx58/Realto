'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  Check,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  Share2,
  Sun,
} from 'lucide-react';
import { IMAGES } from '@/lib/data';

interface CtaAndFooterProps {
  onGetStarted: () => void;
  onOpenLegal: (type: 'privacy' | 'terms') => void;
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Properties', href: '#properties' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Agents', href: '#agents' },
];

export default function CtaAndFooter({
  onGetStarted,
  onOpenLegal,
}: CtaAndFooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-[#FAF9F6] overflow-hidden">
      {/* Find Your Dream Home Faster — Atmospheric Villa Banner */}
      <section className="relative overflow-hidden border-t border-stone-900/6 bg-[#EDF1F5]">
        <div className="pointer-events-none absolute inset-0">
          <Image
            src={IMAGES.heroVilla}
            alt="Terracotta roof Mediterranean villa overlooking sunlit sky"
            fill
            sizes="100vw"
            referrerPolicy="no-referrer"
            className="object-cover object-[72%_center] sm:object-[right_38%]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#EEF2F5] via-[#EEF2F5]/88 to-[#EEF2F5]/20" />
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF9F6] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-10 py-20 sm:py-28">
          <div className="max-w-lg">
            <h2 className="font-display text-balance text-[clamp(2rem,3.6vw,3rem)] font-semibold leading-[1.12] tracking-tight text-stone-900">
              Find Your Dream Home Faster
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-stone-700">
              Explore verified listings, schedule private tours, and work with
              advisors who bring clarity to every step of your search.
            </p>
            <button
              type="button"
              onClick={onGetStarted}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold text-white transition-all duration-150 hover:bg-stone-800 cursor-pointer whitespace-nowrap"
            >
              Get Started Now
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Footer Columns */}
      <div className="mx-auto max-w-6xl px-6 lg:px-10 pt-16 pb-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Column 1: Brand summary & social icons */}
          <div className="md:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-stone-900"
            >
              <Sun
                className="h-4 w-4 text-amber-500 fill-amber-400/90"
                aria-hidden="true"
              />
              REALTO
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-stone-600">
              Find, buy, and lease distinctive residences with confidence. We
              deliver architectural curation and transparent real estate
              advisory across premier US regions.
            </p>

            <div className="mt-5 flex items-center gap-2.5">
              {[
                { label: 'Instagram', icon: Instagram, href: '#home' },
                { label: 'LinkedIn', icon: Linkedin, href: '#agents' },
                { label: 'Website', icon: Globe, href: '#properties' },
                { label: 'Share', icon: Share2, href: '#services' },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-stone-900/12 bg-white text-stone-600 transition-colors hover:bg-stone-900 hover:text-white hover:border-stone-900"
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-stone-900">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs text-stone-600 transition-colors hover:text-stone-900"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-stone-900">Contact Us</h3>
            <ul className="mt-4 space-y-3 text-xs text-stone-600">
              <li className="flex items-center gap-2 tabular-nums">
                <Phone className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                <a
                  href="tel:+12124850648"
                  className="hover:text-stone-900 transition-colors"
                >
                  +1 (212) 485-0648
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-stone-500" aria-hidden="true" />
                <a
                  href="mailto:hello@realtoestates.com"
                  className="hover:text-stone-900 transition-colors"
                >
                  hello@realtoestates.com
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter Form */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-stone-900">
              Subscribe &amp; Newsletter
            </h3>
            <p className="mt-2 text-xs text-stone-600">
              Receive private off-market previews and quarterly reports.
            </p>
            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-700/15 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>You&apos;re subscribed to Realto dispatches.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4" noValidate>
                <div className="flex flex-col gap-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Enter your email"
                    className="w-full rounded-full border border-stone-900/15 bg-white px-4 py-2.5 text-xs text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                  />
                  {error && (
                    <p className="pl-2 text-[11px] text-red-600" role="alert">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="inline-flex w-full sm:w-fit items-center justify-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-stone-800 cursor-pointer"
                  >
                    Subscribe
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Policies */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-stone-900/8 pt-6 text-[11px] text-stone-500">
          <p>© 2026 Realto. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>

      {/* Signature Oversized Masked REALTO Brand Wordmark */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 pt-2 pb-4 select-none">
        <div className="flex items-center justify-center gap-3 sm:gap-6">
          <Sun
            className="h-[clamp(3.2rem,9vw,8.5rem)] w-[clamp(3.2rem,9vw,8.5rem)] shrink-0 text-amber-500 fill-amber-400/95 drop-shadow-xs"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <span
            aria-hidden="true"
            className="realto-wordmark-mask font-display text-[clamp(4rem,16vw,14.5rem)] font-bold leading-[0.86] tracking-[-0.04em]"
          >
            REALTO
          </span>
        </div>
      </div>
    </footer>
  );
}
