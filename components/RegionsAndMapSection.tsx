'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import {
  Compass,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  REGIONS,
  type PropertyListing,
  type RegionId,
} from '@/lib/data';

interface RegionsAndMapSectionProps {
  selectedRegion: RegionId;
  onSelectRegion: (region: RegionId) => void;
  properties: PropertyListing[];
  selectedPropertyId: string;
  onSelectProperty: (id: string) => void;
  onOpenPropertyModal: (property: PropertyListing) => void;
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export default function RegionsAndMapSection({
  selectedRegion,
  onSelectRegion,
  properties,
  selectedPropertyId,
  onSelectProperty,
  onOpenPropertyModal,
  onResetFilters,
  hasActiveFilters,
}: RegionsAndMapSectionProps) {
  const [zoom, setZoom] = useState(1);

  const activeProperty =
    properties.find((p) => p.id === selectedPropertyId) ?? properties[0];

  const handleZoomIn = () => setZoom((z) => Math.min(1.45, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleRecenter = () => setZoom(1);

  return (
    <section
      id="properties"
      className="scroll-mt-16 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-10">
        {/* Popular Regions */}
        <div className="text-center">
          <h2 className="font-display text-balance text-[clamp(1.75rem,3vw,2.35rem)] font-semibold tracking-tight text-stone-900">
            Popular Regions
          </h2>
          <p className="mx-auto mt-2.5 max-w-lg text-sm text-stone-600">
            Select a region to explore available residences and neighborhood listings.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
          {REGIONS.map((region) => {
            const isSelected = selectedRegion === region.id;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() =>
                  onSelectRegion(isSelected ? 'All' : region.id)
                }
                aria-pressed={isSelected}
                className="group flex flex-col items-center focus-visible:outline-none cursor-pointer"
              >
                <div
                  className={`relative aspect-square w-full max-w-[220px] overflow-hidden rounded-full transition-all duration-300 ${
                    isSelected
                      ? 'ring-2 ring-amber-500 ring-offset-4 ring-offset-white shadow-lg'
                      : 'shadow-sm group-hover:shadow-md'
                  }`}
                >
                  <Image
                    src={region.image}
                    alt={`${region.label} architectural residence`}
                    fill
                    sizes="(max-width: 640px) 44vw, (max-width: 1024px) 28vw, 220px"
                    referrerPolicy="no-referrer"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className={`absolute inset-0 transition-colors duration-200 ${
                      isSelected
                        ? 'bg-stone-950/35'
                        : 'bg-stone-950/25 group-hover:bg-stone-950/35'
                    }`}
                  />
                  <span className="absolute inset-0 flex items-center justify-center px-3 text-center font-display text-base sm:text-lg font-semibold text-white drop-shadow-sm">
                    {region.label}
                  </span>
                </div>
                <span className="mt-3 text-xs text-stone-500 tabular-nums">
                  {region.listingCount} homes · Avg {region.avgPrice}
                </span>
              </button>
            );
          })}
        </div>

        {/* Interactive Featured Listings + Stylized Neighborhood Map */}
        <div className="mt-20 border-t border-stone-900/8 pt-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-stone-900">
                {selectedRegion === 'All'
                  ? 'Featured Residences'
                  : `Residences in ${selectedRegion}`}
              </h3>
              <p className="mt-1 text-sm text-stone-600 tabular-nums">
                Showing {properties.length}{' '}
                {properties.length === 1 ? 'listing' : 'listings'}
                {selectedRegion !== 'All' ? ` across ${selectedRegion}` : ' across all regions'}
              </p>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 underline underline-offset-4 hover:text-stone-900 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset filters
              </button>
            )}
          </div>

          {properties.length === 0 ? (
            <div className="rounded-2xl border border-stone-900/10 bg-[#FAF9F6] px-6 py-16 text-center">
              <p className="font-display text-lg font-semibold text-stone-900">
                No residences match those exact filters
              </p>
              <p className="mt-2 text-sm text-stone-600">
                Try broadening your budget or switching back to all regions.
              </p>
              <button
                type="button"
                onClick={onResetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-2.5 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
              >
                View All Residences
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
              {/* Left Column: Curated Property Cards */}
              <div className="flex flex-col gap-4 lg:col-span-6">
                {properties.map((property) => {
                  const isActive = activeProperty?.id === property.id;
                  return (
                    <motion.article
                      layout
                      key={property.id}
                      onClick={() => onSelectProperty(property.id)}
                      className={`group flex flex-col sm:flex-row gap-4 rounded-2xl border p-3.5 transition-all duration-150 cursor-pointer ${
                        isActive
                          ? 'border-stone-900/25 bg-[#FAF9F6] shadow-[0_8px_28px_rgba(26,24,22,0.06)]'
                          : 'border-stone-900/8 bg-white hover:border-stone-900/20 hover:bg-[#FAF9F6]/60'
                      }`}
                    >
                      {/* Thumbnail */}
                      <div className="relative h-44 sm:h-32 sm:w-36 shrink-0 overflow-hidden rounded-xl bg-stone-200">
                        <Image
                          src={property.image}
                          alt={property.title}
                          fill
                          sizes="(max-width: 640px) 100vw, 144px"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                        <div>
                          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                            <span>
                              {property.category === 'Buy' ? 'For Sale' : 'For Rent'} ·{' '}
                              {property.type}
                            </span>
                            <span className="inline-flex items-center gap-1 font-medium text-stone-700 tabular-nums">
                              <Star
                                className="h-3 w-3 fill-amber-400 text-amber-500"
                                aria-hidden="true"
                              />
                              {property.rating.toFixed(1)}
                            </span>
                          </div>

                          <div className="mt-1 flex items-baseline gap-1 font-display text-xl font-bold tracking-tight text-stone-900 tabular-nums">
                            {property.priceLabel}
                            {property.priceUnit && (
                              <span className="text-xs font-medium text-stone-500">
                                {property.priceUnit}
                              </span>
                            )}
                          </div>

                          <h4 className="mt-0.5 truncate text-sm font-semibold text-stone-900">
                            {property.title}
                          </h4>
                          <p className="truncate text-xs text-stone-500">
                            {property.address}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-900/6 text-xs text-stone-600 tabular-nums">
                          <span>
                            {property.beds} Bed · {property.baths} Bath ·{' '}
                            {property.sqft.toLocaleString()} sqft
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenPropertyModal(property);
                            }}
                            className="font-semibold text-stone-900 underline underline-offset-4 hover:text-amber-700 cursor-pointer whitespace-nowrap"
                          >
                            View details
                          </button>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Right Column: Interactive Cartographic Region Map */}
              <div className="relative min-h-[420px] lg:min-h-full lg:col-span-6 overflow-hidden rounded-2xl border border-stone-900/10 bg-[#F3EFE6]">
                {/* Scaled cartographic canvas */}
                <div
                  style={{ transform: `scale(${zoom})` }}
                  className="relative h-full w-full min-h-[420px] origin-center transition-transform duration-300 ease-out"
                >
                  {/* Soft architectural map terrain blocks & parks */}
                  <div className="absolute -left-10 top-6 h-40 w-44 rounded-[40%] bg-[#E7E5DC]/90" />
                  <div className="absolute right-8 top-12 h-32 w-48 rounded-[35%] bg-[#E6EFE4]/75" />
                  <div className="absolute left-16 bottom-8 h-36 w-56 rounded-[38%] bg-[#DCE8EC]/70" />
                  <div className="absolute -right-8 bottom-10 h-44 w-44 rounded-full bg-[#E8E2D4]/85" />

                  {/* Subtle architectural street grid lines */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-60"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, rgba(255,255,255,0.85) 2px, transparent 2px), linear-gradient(to bottom, rgba(255,255,255,0.85) 2px, transparent 2px)',
                      backgroundSize: '58px 58px',
                      transform: 'rotate(-8deg) scale(1.25)',
                    }}
                  />
                  {/* Primary arterial avenues */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[46%] h-1.5 bg-white/90 -rotate-3"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-[48%] w-1.5 bg-white/90 rotate-6"
                  />

                  {/* Subtle neighborhood names */}
                  <span className="pointer-events-none absolute left-[18%] top-[19%] text-[11px] font-medium tracking-wide text-stone-500/80">
                    Upper East
                  </span>
                  <span className="pointer-events-none absolute right-[16%] top-[52%] text-[11px] font-medium tracking-wide text-stone-500/80">
                    Waterfront Park
                  </span>
                  <span className="pointer-events-none absolute left-[24%] bottom-[22%] text-[11px] font-medium tracking-wide text-stone-500/80">
                    Harbor District
                  </span>

                  {/* Translucent amber focus ring around active residence */}
                  {activeProperty && (
                    <div
                      style={{
                        left: `${activeProperty.mapX}%`,
                        top: `${activeProperty.mapY}%`,
                      }}
                      className="pointer-events-none absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-500/40 bg-amber-400/18 transition-all duration-300"
                    />
                  )}

                  {/* Clickable Property Pins */}
                  {properties.map((property) => {
                    const isActive = activeProperty?.id === property.id;
                    return (
                      <button
                        key={property.id}
                        type="button"
                        onClick={() => onSelectProperty(property.id)}
                        style={{
                          left: `${property.mapX}%`,
                          top: `${property.mapY}%`,
                        }}
                        aria-label={`Select ${property.title} at ${property.priceLabel}`}
                        className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center transition-transform duration-150 cursor-pointer ${
                          isActive ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                        }`}
                      >
                        <span
                          className={`mb-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tabular-nums shadow-sm whitespace-nowrap transition-colors ${
                            isActive
                              ? 'bg-stone-900 text-white'
                              : 'bg-white text-stone-800 border border-stone-900/10 group-hover:bg-stone-900 group-hover:text-white'
                          }`}
                        >
                          {property.priceLabel}
                        </span>
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white shadow-md ${
                            isActive ? 'bg-amber-500 text-white' : 'bg-stone-800 text-white'
                          }`}
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Active Residence Map Preview Card (bottom-left) */}
                {activeProperty && (
                  <div className="absolute bottom-4 left-4 right-20 sm:right-auto sm:w-64 rounded-xl border border-stone-900/10 bg-white/95 p-3 shadow-md backdrop-blur-sm">
                    <p className="text-[11px] font-medium text-stone-500">
                      {activeProperty.region}
                    </p>
                    <p className="truncate font-display text-sm font-semibold text-stone-900">
                      {activeProperty.title}
                    </p>
                    <div className="mt-1.5 flex items-center justify-between text-xs tabular-nums">
                      <span className="font-semibold text-stone-900">
                        {activeProperty.priceLabel}
                        {activeProperty.priceUnit ?? ''}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenPropertyModal(activeProperty)}
                        className="font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
                      >
                        Inspect
                      </button>
                    </div>
                  </div>
                )}

                {/* Map Zoom & Recenter Controls */}
                <div className="absolute bottom-4 right-4 flex flex-col gap-1.5">
                  <button
                    type="button"
                    onClick={handleZoomIn}
                    aria-label="Zoom in map"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 bg-white text-stone-800 shadow-sm hover:bg-stone-50 cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleZoomOut}
                    aria-label="Zoom out map"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 bg-white text-stone-800 shadow-sm hover:bg-stone-50 cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRecenter}
                    aria-label="Reset map zoom"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 bg-white text-stone-800 shadow-sm hover:bg-stone-50 cursor-pointer"
                  >
                    <Compass className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
