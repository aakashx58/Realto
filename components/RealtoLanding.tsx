'use client';

import { useMemo, useState } from 'react';
import RealtoHeader from '@/components/RealtoHeader';
import HeroSearchSection, {
  type SearchFilters,
} from '@/components/HeroSearchSection';
import RegionsAndMapSection from '@/components/RegionsAndMapSection';
import AppAndTestimonialsSection from '@/components/AppAndTestimonialsSection';
import CtaAndFooter from '@/components/CtaAndFooter';
import {
  AppDownloadModal,
  ContactModal,
  LegalModal,
  PropertyDetailModal,
} from '@/components/RealtoModals';
import { PROPERTIES, type PropertyListing, type RegionId } from '@/lib/data';

const DEFAULT_FILTERS: SearchFilters = {
  category: 'All',
  region: 'All',
  type: 'All',
  priceRange: 'any',
};

export default function RealtoLanding() {
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>(
    PROPERTIES[0].id
  );
  const [modalProperty, setModalProperty] = useState<PropertyListing | null>(
    null
  );
  const [contactOpen, setContactOpen] = useState(false);
  const [contactTab, setContactTab] = useState<'general' | 'sell' | 'agent'>(
    'general'
  );
  const [contactAgentName, setContactAgentName] = useState<string | undefined>(
    undefined
  );
  const [appModalOpen, setAppModalOpen] = useState(false);
  const [legalType, setLegalType] = useState<'privacy' | 'terms' | null>(null);

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (filters.category !== 'All' && p.category !== filters.category) {
        return false;
      }
      if (filters.region !== 'All' && p.region !== filters.region) {
        return false;
      }
      if (filters.type !== 'All' && p.type !== filters.type) {
        return false;
      }
      if (filters.priceRange === 'under-2.5m') {
        return p.category === 'Buy' && p.price < 2500000;
      }
      if (filters.priceRange === '2.5m-4m') {
        return p.category === 'Buy' && p.price >= 2500000 && p.price <= 4000000;
      }
      if (filters.priceRange === 'over-4m') {
        return p.category === 'Buy' && p.price > 4000000;
      }
      if (filters.priceRange === 'rent-monthly') {
        return p.category === 'Rent';
      }
      return true;
    });
  }, [filters]);

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.region !== 'All' ||
    filters.type !== 'All' ||
    filters.priceRange !== 'any';

  const scrollToProperties = () => {
    const el = document.getElementById('properties');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenContact = (
    tab: 'general' | 'sell' | 'agent' = 'general',
    agentName?: string
  ) => {
    setContactTab(tab);
    setContactAgentName(agentName);
    setContactOpen(true);
  };

  const handleServiceAction = (serviceId: 'buy' | 'rent' | 'sell') => {
    if (serviceId === 'buy') {
      setFilters({ ...DEFAULT_FILTERS, category: 'Buy' });
      scrollToProperties();
    } else if (serviceId === 'rent') {
      setFilters({ ...DEFAULT_FILTERS, category: 'Rent' });
      scrollToProperties();
    } else {
      handleOpenContact('sell');
    }
  };

  const handleSelectRegion = (region: RegionId) => {
    setFilters((prev) => ({ ...prev, region }));
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900">
      <RealtoHeader onOpenContact={(tab) => handleOpenContact(tab ?? 'general')} />

      <main>
        <HeroSearchSection
          filters={filters}
          onChangeFilters={setFilters}
          onSearchSubmit={scrollToProperties}
          onServiceAction={handleServiceAction}
        />

        <RegionsAndMapSection
          selectedRegion={filters.region}
          onSelectRegion={handleSelectRegion}
          properties={filteredProperties}
          selectedPropertyId={selectedPropertyId}
          onSelectProperty={setSelectedPropertyId}
          onOpenPropertyModal={setModalProperty}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          hasActiveFilters={hasActiveFilters}
        />

        <AppAndTestimonialsSection
          onOpenAppModal={() => setAppModalOpen(true)}
          onOpenContactAgent={(name) => handleOpenContact('agent', name)}
        />
      </main>

      <CtaAndFooter
        onGetStarted={() => handleOpenContact('general')}
        onOpenLegal={setLegalType}
      />

      <PropertyDetailModal
        property={modalProperty}
        onClose={() => setModalProperty(null)}
      />

      <ContactModal
        key={`${contactTab}-${contactAgentName ?? 'none'}-${contactOpen}`}
        open={contactOpen}
        initialTab={contactTab}
        agentName={contactAgentName}
        onClose={() => setContactOpen(false)}
      />

      <AppDownloadModal
        open={appModalOpen}
        onClose={() => setAppModalOpen(false)}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
