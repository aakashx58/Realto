'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Heart,
  Home,
  Search,
  Smartphone,
  Star,
  User,
} from 'lucide-react';
import {
  AGENTS,
  IMAGES,
  PROPERTIES,
  TESTIMONIALS,
} from '@/lib/data';

interface AppAndTestimonialsSectionProps {
  onOpenAppModal: () => void;
  onOpenContactAgent: (agentName: string) => void;
}

const MOSAIC_IMAGES = [
  IMAGES.florida,
  IMAGES.nyc,
  IMAGES.sf,
  IMAGES.california,
  IMAGES.interior,
  IMAGES.heroVilla,
  IMAGES.florida,
  IMAGES.sf,
];

export default function AppAndTestimonialsSection({
  onOpenAppModal,
  onOpenContactAgent,
}: AppAndTestimonialsSectionProps) {
  const [phoneTab, setPhoneTab] = useState<'All' | 'Buy' | 'Rent'>('All');
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const current = TESTIMONIALS[activeTestimonial];
  const nextItem = TESTIMONIALS[(activeTestimonial + 1) % TESTIMONIALS.length];

  const phoneListings = PROPERTIES.filter((p) =>
    phoneTab === 'All' ? true : p.category === phoneTab
  ).slice(0, 2);

  const handlePrev = () => {
    setActiveTestimonial(
      (i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const handleNext = () => {
    setActiveTestimonial((i) => (i + 1) % TESTIMONIALS.length);
  };

  return (
    <>
      {/* Find Your Dream Property — Mobile App Showcase */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-20 sm:py-24 border-t border-stone-900/6">
        <div className="mx-auto max-w-6xl px-6 lg:px-10 text-center">
          <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-tight text-stone-900">
            Find Your Dream Property
          </h2>

          {/* Flanking Gallery Mosaic + Centered Smartphone Mockup */}
          <div className="relative mt-12 flex items-center justify-center py-6">
            {/* Soft faded photo mosaic behind phone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-3 opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_48%,transparent_96%)]"
            >
              {MOSAIC_IMAGES.map((src, idx) => (
                <div
                  key={`${src}-${idx}`}
                  className={`relative aspect-[4/3] overflow-hidden rounded-xl shadow-xs ${
                    idx % 2 === 0 ? 'translate-y-3' : '-translate-y-3'
                  }`}
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="160px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Secondary row for visual fullness on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden sm:grid absolute inset-x-10 top-[68%] -translate-y-1/2 grid-cols-6 lg:grid-cols-8 gap-3 opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_92%)]"
            >
              {[...MOSAIC_IMAGES].reverse().map((src, idx) => (
                <div
                  key={`row2-${idx}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-xl"
                >
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes="140px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Realistic Smartphone Frame */}
            <div className="relative z-10 w-[264px] rounded-[2.4rem] border-[6px] border-stone-900 bg-white p-3.5 text-left shadow-[0_28px_60px_rgba(26,24,22,0.18)]">
              {/* Top speaker notch */}
              <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-stone-200" />

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-medium text-stone-500">Hello</p>
                  <p className="font-display text-sm font-semibold text-stone-900">
                    Good to see you
                  </p>
                </div>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-stone-100 text-stone-700">
                  <Search className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              {/* Interactive segmented tab inside mockup */}
              <div className="mt-3 flex gap-1 rounded-full bg-stone-100 p-1">
                {(['All', 'Buy', 'Rent'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setPhoneTab(tab)}
                    className={`flex-1 rounded-full py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                      phoneTab === tab
                        ? 'bg-stone-900 text-white'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Preview property cards inside phone */}
              <div className="mt-3 space-y-2.5">
                {phoneListings.map((item) => (
                  <div
                    key={item.id}
                    className="overflow-hidden rounded-xl border border-stone-900/8 bg-[#FAF9F6]"
                  >
                    <div className="relative h-24 w-full">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="220px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-2.5">
                      <p className="font-display text-xs font-bold text-stone-900 tabular-nums">
                        {item.priceLabel}
                        {item.priceUnit ?? ''}
                      </p>
                      <p className="truncate text-[11px] text-stone-600">
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom app nav icons */}
              <div className="mt-3.5 flex items-center justify-around border-t border-stone-900/8 pt-2.5 text-stone-400">
                <Home className="h-4 w-4 text-stone-900" aria-hidden="true" />
                <Compass className="h-4 w-4" aria-hidden="true" />
                <Heart className="h-4 w-4" aria-hidden="true" />
                <User className="h-4 w-4" aria-hidden="true" />
              </div>
            </div>
          </div>

          <p className="mx-auto mt-10 max-w-xl text-sm leading-relaxed text-stone-600">
            <span className="font-semibold text-amber-600">REALTO</span> is a
            trusted property platform for buyers, sellers, and investors. Make
            confident decisions with verified listings, local advisors, and
            real-time neighborhood insights.
          </p>

          <button
            type="button"
            onClick={onOpenAppModal}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-xs font-semibold text-white transition-all duration-150 hover:bg-stone-800 cursor-pointer whitespace-nowrap"
          >
            <Smartphone className="h-4 w-4" aria-hidden="true" />
            Download on the App Store
          </button>
        </div>
      </section>

      {/* What Our Clients Say — Testimonials Carousel */}
      <section className="bg-white py-20 sm:py-24 border-t border-stone-900/6">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[clamp(1.65rem,2.8vw,2.2rem)] font-semibold tracking-tight text-stone-900">
                What Our Clients Say
              </h2>
              <p className="mt-1.5 text-sm text-stone-600">
                Trusted by home buyers, sellers, and long-term investors
              </p>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous client testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-stone-900/15 bg-white text-stone-800 transition-colors hover:bg-stone-100 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next client testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-stone-900 text-white transition-colors hover:bg-stone-800 cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-9">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: 14 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -14 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 gap-6 sm:grid-cols-12 items-center"
                >
                  <div className="sm:col-span-5">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-stone-100 shadow-xs">
                      <Image
                        src={current.homeImage}
                        alt={current.homeTitle}
                        fill
                        sizes="(max-width: 640px) 100vw, 340px"
                        referrerPolicy="no-referrer"
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className="sm:col-span-7">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${current.rating} out of 5 stars`}
                    >
                      {Array.from({ length: current.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 text-base sm:text-lg leading-relaxed text-stone-800">
                      &ldquo;{current.quote}&rdquo;
                    </blockquote>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F0EA] font-display text-sm font-semibold text-stone-800">
                        {current.author
                          .split(' ')
                          .filter((w) => w !== '&')
                          .slice(0, 2)
                          .map((n) => n[0])
                          .join('')}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-stone-900">
                          {current.author}
                        </p>
                        <p className="text-xs text-stone-500">
                          {current.role} · {current.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next property preview peek */}
            <div className="hidden lg:block lg:col-span-3">
              <button
                type="button"
                onClick={handleNext}
                aria-label={`View story from ${nextItem.author}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-stone-900/10 text-left cursor-pointer"
              >
                <Image
                  src={nextItem.homeImage}
                  alt={nextItem.homeTitle}
                  fill
                  sizes="260px"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/15 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <p className="text-[11px] opacity-85">Next Story</p>
                  <p className="truncate text-xs font-semibold">
                    {nextItem.author}
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Advisors Section (anchors #agents nav link) */}
      <section
        id="agents"
        className="scroll-mt-20 bg-[#FAF9F6] py-16 sm:py-20 border-t border-stone-900/6"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-[clamp(1.6rem,2.6vw,2.1rem)] font-semibold tracking-tight text-stone-900">
                Regional Advisors
              </h2>
              <p className="mt-1.5 text-sm text-stone-600">
                Dedicated specialists offering private market access and local counsel.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-stone-900/8 bg-white transition-shadow duration-200 hover:shadow-md"
              >
                <div className="relative h-48 w-full overflow-hidden bg-stone-200">
                  <Image
                    src={agent.image}
                    alt={`${agent.region} residential market`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-4 text-xs font-semibold text-white">
                    {agent.region}
                  </p>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-semibold text-stone-900">
                      {agent.name}
                    </h3>
                    <p className="mt-1 text-xs text-stone-600">
                      {agent.specialty}
                    </p>
                    <p className="mt-3 text-xs text-stone-500 tabular-nums">
                      {agent.experience} · {agent.closedVolume}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenContactAgent(agent.name)}
                    className="mt-5 w-full rounded-full border border-stone-900/15 py-2 text-xs font-semibold text-stone-900 transition-colors hover:bg-stone-900 hover:text-white cursor-pointer"
                  >
                    Connect with Advisor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
