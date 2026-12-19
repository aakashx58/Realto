'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Building2,
  ChevronDown,
  Home,
  KeyRound,
  Search,
} from 'lucide-react';
import {
  IMAGES,
  SERVICES,
  type ListingCategory,
  type PropertyType,
  type RegionId,
} from '@/lib/data';

export interface SearchFilters {
  category: 'All' | ListingCategory;
  region: RegionId;
  type: 'All' | PropertyType;
  priceRange: 'any' | 'under-2.5m' | '2.5m-4m' | 'over-4m' | 'rent-monthly';
}

interface HeroSearchSectionProps {
  filters: SearchFilters;
  onChangeFilters: (next: SearchFilters) => void;
  onSearchSubmit: () => void;
  onServiceAction: (serviceId: 'buy' | 'rent' | 'sell') => void;
}

export default function HeroSearchSection({
  filters,
  onChangeFilters,
  onSearchSubmit,
  onServiceAction,
}: HeroSearchSectionProps) {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  const getServiceIcon = (id: 'buy' | 'rent' | 'sell') => {
    if (id === 'buy') {
      return (
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 border border-emerald-700/10">
          <Home className="h-5 w-5" aria-hidden="true" />
        </div>
      );
    }
    if (id === 'rent') {
      return (
        <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 border border-amber-500/15">
          <KeyRound className="h-5 w-5" aria-hidden="true" />
        </div>
      );
    }
    return (
      <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-stone-100 text-stone-800 border border-stone-900/10">
        <Building2 className="h-5 w-5" aria-hidden="true" />
      </div>
    );
  };

  return (
    <>
      <section
        id="home"
        className="relative overflow-hidden bg-[#FAF9F6] pt-24 sm:pt-28"
      >
        {/* Full-bleed atmospheric architectural villa background positioned smoothly below headline */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 top-[210px] sm:top-[220px] lg:top-[180px] z-0">
          <div className="relative h-full w-full">
            <Image
              src={IMAGES.heroVilla}
              alt="Mediterranean limestone villa bathed in warm morning sunlight"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-[28%_center] sm:object-[25%_45%]"
            />
            {/* Top fade blending villa sky seamlessly into crisp alabaster canvas */}
            <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#FAF9F6] via-[#FAF9F6]/85 to-transparent" />
            {/* Bottom misty fade leading seamlessly into the About Realto editorial statement */}
            <div className="absolute inset-x-0 bottom-0 h-64 sm:h-72 bg-gradient-to-t from-[#FAF9F6] via-[#FAF9F6]/90 to-transparent" />
            {/* Soft horizontal wash keeping center text ultra legible */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/15 via-transparent to-[#FAF9F6]/45" />
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium text-stone-600"
          >
            Welcome to Realto
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-balance mx-auto mt-3 max-w-4xl text-[clamp(2.35rem,5.2vw,4.25rem)] font-bold leading-[1.08] tracking-[-0.03em] text-stone-900"
          >
            Find A Home That
            <br />
            <span className="inline-flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1">
              <span>Suits Your</span>
              <span
                aria-hidden="true"
                className="inline-flex h-11 w-11 sm:h-13 sm:w-13 items-center justify-center rounded-2xl border border-stone-900/12 bg-white/95 shadow-xs text-stone-800 align-middle"
              >
                <Home className="h-5 w-5 sm:h-6 sm:w-6 stroke-[1.75]" />
              </span>
              <span>Lifestyle</span>
            </span>
          </motion.h1>

          {/* Floating Horizontal Search & Filter Bar */}
          <motion.form
            onSubmit={handleFormSubmit}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Filter available properties"
            className="mx-auto mt-8 sm:mt-10 max-w-3xl rounded-2xl sm:rounded-full border border-stone-900/10 bg-white/95 p-3 sm:p-2 sm:pl-6 shadow-[0_14px_40px_rgba(26,24,22,0.08)] backdrop-blur-md"
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1.15fr_0.95fr_1.1fr_auto] sm:items-center sm:gap-0">
              {/* Category */}
              <div className="flex flex-col text-left sm:pr-4 sm:border-r sm:border-stone-900/10">
                <label
                  htmlFor="filter-category"
                  className="text-[11px] font-medium text-stone-500"
                >
                  Category
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="filter-category"
                    value={filters.category}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        category: e.target.value as SearchFilters['category'],
                      })
                    }
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="All">Rent / Buy</option>
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-stone-500"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Location */}
              <div className="flex flex-col text-left sm:px-4 sm:border-r sm:border-stone-900/10">
                <label
                  htmlFor="filter-region"
                  className="text-[11px] font-medium text-stone-500"
                >
                  Location
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="filter-region"
                    value={filters.region}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        region: e.target.value as RegionId,
                      })
                    }
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Regions</option>
                    <option value="New York City">New York City</option>
                    <option value="Florida">Florida</option>
                    <option value="San Francisco">San Francisco</option>
                    <option value="California">California</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-stone-500"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Property Type */}
              <div className="flex flex-col text-left sm:px-4 sm:border-r sm:border-stone-900/10">
                <label
                  htmlFor="filter-type"
                  className="text-[11px] font-medium text-stone-500"
                >
                  Type
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="filter-type"
                    value={filters.type}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        type: e.target.value as SearchFilters['type'],
                      })
                    }
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="All">All Types</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Duplex">Duplex</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-stone-500"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Price Range */}
              <div className="flex flex-col text-left sm:px-4">
                <label
                  htmlFor="filter-price"
                  className="text-[11px] font-medium text-stone-500"
                >
                  Budget
                </label>
                <div className="relative mt-0.5 flex items-center">
                  <select
                    id="filter-price"
                    value={filters.priceRange}
                    onChange={(e) =>
                      onChangeFilters({
                        ...filters,
                        priceRange: e.target.value as SearchFilters['priceRange'],
                      })
                    }
                    className="w-full appearance-none bg-transparent pr-5 text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="any">Any Price</option>
                    <option value="under-2.5m">Under $2.5M</option>
                    <option value="2.5m-4m">$2.5M – $4M</option>
                    <option value="over-4m">$4M+</option>
                    <option value="rent-monthly">Monthly Lease</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-0 h-3.5 w-3.5 text-stone-500"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Search Submit */}
              <button
                type="submit"
                aria-label="Search matching properties"
                className="mt-1 sm:mt-0 inline-flex h-12 sm:w-12 items-center justify-center gap-2 rounded-full bg-stone-900 px-5 sm:px-0 text-sm font-semibold text-white transition-transform duration-150 hover:bg-stone-800 active:scale-95 cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
                <span className="sm:hidden">Search Properties</span>
              </button>
            </div>
          </motion.form>

          {/* Generous airy breathing room letting the Mediterranean villa shine */}
          <div className="h-48 sm:h-64 lg:h-80" aria-hidden="true" />

          {/* About Realto statement resting smoothly on the misty horizon */}
          <div id="about" className="scroll-mt-24 pt-6 pb-16 sm:pb-20">
            <p className="text-xs font-medium text-stone-600">About Realto</p>
            <h2 className="font-display text-balance mx-auto mt-4 max-w-3xl text-[clamp(1.35rem,2.6vw,2.05rem)] font-medium leading-[1.35] tracking-[-0.02em] text-stone-900">
              Established in 2020, Realto is on a mission to bring clarity to
              property search. Rooted in architectural care, we connect buyers,
              sellers, and long-term investors with enduring residences.
            </h2>

            {/* Subtle inline verified portfolio facts */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-stone-600">
              <span className="tabular-nums">
                <strong className="font-semibold text-stone-900">640+</strong>{' '}
                verified residences
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-300">
                ·
              </span>
              <span className="tabular-nums">
                <strong className="font-semibold text-stone-900">$1.8B</strong>{' '}
                closed volume since 2020
              </span>
              <span aria-hidden="true" className="hidden sm:inline text-stone-300">
                ·
              </span>
              <span>4 premier coastal &amp; urban markets</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Triad */}
      <section
        id="services"
        className="scroll-mt-20 border-t border-stone-900/6 bg-gradient-to-b from-[#FAF9F6] to-[#F4F1EC]/55 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8 lg:gap-12">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="flex flex-col items-center text-center px-2"
              >
                {getServiceIcon(service.id)}
                <h3 className="font-display text-lg font-semibold tracking-tight text-stone-900">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-600">
                  {service.description}
                </p>
                <button
                  type="button"
                  onClick={() => onServiceAction(service.id)}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-stone-900/15 bg-white px-5 py-2 text-xs font-semibold text-stone-800 transition-all duration-150 hover:bg-stone-900 hover:text-white hover:border-stone-900 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {service.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
