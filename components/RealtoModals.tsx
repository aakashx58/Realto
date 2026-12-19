'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import {
  BedDouble,
  Bath,
  Check,
  Maximize2,
  MapPin,
  Phone,
  Mail,
  Smartphone,
  Star,
  X,
} from 'lucide-react';
import type { PropertyListing } from '@/lib/data';

interface PropertyModalProps {
  property: PropertyListing | null;
  onClose: () => void;
}

export function PropertyDetailModal({ property, onClose }: PropertyModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setPreferredDate('');
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {property && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="property-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close property details"
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-stone-900 shadow-sm hover:bg-stone-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Left Gallery & Description */}
              <div className="md:col-span-7 p-5 sm:p-7">
                <div className="relative h-60 sm:h-72 w-full overflow-hidden rounded-2xl bg-stone-100">
                  <Image
                    src={property.image}
                    alt={property.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 500px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                  <span>
                    {property.category === 'Buy' ? 'For Sale' : 'For Rent'} ·{' '}
                    {property.type} · Built {property.yearBuilt}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-stone-800 tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {property.rating.toFixed(1)}
                  </span>
                </div>

                <h3
                  id="property-modal-title"
                  className="mt-2 font-display text-2xl font-bold tracking-tight text-stone-900"
                >
                  {property.title}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-600">
                  <MapPin className="h-4 w-4 text-stone-400 shrink-0" />
                  {property.address}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-5 border-y border-stone-900/8 py-3.5 text-sm text-stone-700 tabular-nums">
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-4 w-4 text-stone-400" />
                    {property.beds} Beds
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bath className="h-4 w-4 text-stone-400" />
                    {property.baths} Baths
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Maximize2 className="h-4 w-4 text-stone-400" />
                    {property.sqft.toLocaleString()} sqft
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-stone-600">
                  {property.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {property.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs text-stone-700"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Tour Request Panel */}
              <div className="md:col-span-5 flex flex-col justify-between bg-[#FAF9F6] p-6 sm:p-7 md:border-l md:border-stone-900/8">
                <div>
                  <p className="text-xs font-medium text-stone-500">
                    {property.category === 'Buy' ? 'Asking Price' : 'Lease Rate'}
                  </p>
                  <p className="mt-1 font-display text-3xl font-bold tracking-tight text-stone-900 tabular-nums">
                    {property.priceLabel}
                    {property.priceUnit && (
                      <span className="text-sm font-medium text-stone-500">
                        {property.priceUnit}
                      </span>
                    )}
                  </p>

                  <div className="mt-6 rounded-2xl border border-stone-900/8 bg-white p-4">
                    <p className="text-[11px] font-medium text-stone-500">
                      Listing Advisor
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold text-stone-900">
                      {property.agent.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {property.agent.role}
                    </p>
                    <div className="mt-3 space-y-1.5 text-xs text-stone-600 tabular-nums">
                      <p className="flex items-center gap-2">
                        <Phone className="h-3.5 w-3.5 text-stone-400" />
                        {property.agent.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="h-3.5 w-3.5 text-stone-400" />
                        {property.agent.email}
                      </p>
                    </div>
                  </div>

                  {submitted ? (
                    <div className="mt-6 rounded-2xl border border-emerald-700/15 bg-emerald-50 p-5 text-center">
                      <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white">
                        <Check className="h-5 w-5" />
                      </div>
                      <p className="mt-3 font-display text-sm font-semibold text-emerald-900">
                        Private Tour Requested
                      </p>
                      <p className="mt-1 text-xs text-emerald-800/80">
                        {property.agent.name} will confirm your viewing details
                        shortly.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
                      <h4 className="font-display text-sm font-semibold text-stone-900">
                        Schedule a Private Tour
                      </h4>
                      <input
                        type="text"
                        placeholder="Full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-xl border border-stone-900/12 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                      />
                      <input
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl border border-stone-900/12 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:outline-none"
                      />
                      <input
                        type="date"
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        aria-label="Preferred tour date"
                        className="w-full rounded-xl border border-stone-900/12 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-stone-900 focus:outline-none"
                      />
                      {error && (
                        <p className="text-xs text-red-600" role="alert">
                          {error}
                        </p>
                      )}
                      <button
                        type="submit"
                        className="w-full rounded-full bg-stone-900 py-3 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
                      >
                        Request Private Viewing
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ContactModalProps {
  open: boolean;
  initialTab: 'general' | 'sell' | 'agent';
  agentName?: string;
  onClose: () => void;
}

export function ContactModal({
  open,
  initialTab,
  agentName,
  onClose,
}: ContactModalProps) {
  const [tab, setTab] = useState<'general' | 'sell' | 'agent'>(initialTab);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    setName('');
    setEmail('');
    setMessage('');
    setAddress('');
    onClose();
  };

  const activeTab = tab;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (activeTab === 'sell' && !address.trim()) {
      setError('Please include the property address or city.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 sm:p-8 shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <h3
              id="contact-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-stone-900"
            >
              {activeTab === 'sell'
                ? 'Request a Property Valuation'
                : activeTab === 'agent' && agentName
                ? `Connect with ${agentName}`
                : 'Speak with Realto'}
            </h3>
            <p className="mt-1.5 text-sm text-stone-600">
              {activeTab === 'sell'
                ? 'Receive a confidential market assessment tailored to your property.'
                : 'Tell us what you are looking for and an advisor will respond promptly.'}
            </p>

            {/* Segmented tabs */}
            <div className="mt-5 flex gap-1 rounded-full bg-[#F4F1EC] p-1">
              {[
                { id: 'general' as const, label: 'General Inquiry' },
                { id: 'sell' as const, label: 'Sell a Home' },
                { id: 'agent' as const, label: 'Advisor Call' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setTab(item.id);
                    setSubmitted(false);
                    setError('');
                  }}
                  className={`flex-1 rounded-full py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === item.id
                      ? 'bg-white text-stone-900 shadow-xs'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="mt-6 rounded-2xl border border-emerald-700/15 bg-emerald-50 p-6 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-white">
                  <Check className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display text-base font-semibold text-emerald-900">
                  Inquiry Received
                </p>
                <p className="mt-1 text-xs text-emerald-800/85">
                  Thank you, {name}. A Realto specialist will reach out to{' '}
                  {email} within one business day.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-5 rounded-full bg-stone-900 px-6 py-2 text-xs font-semibold text-white cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-3.5" noValidate>
                <input
                  type="text"
                  placeholder="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-stone-900/12 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-stone-900/12 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white focus:outline-none"
                />
                {activeTab === 'sell' && (
                  <input
                    type="text"
                    placeholder="Property address or neighborhood"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full rounded-xl border border-stone-900/12 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white focus:outline-none"
                  />
                )}
                <textarea
                  rows={3}
                  placeholder={
                    activeTab === 'sell'
                      ? 'Share timeline, renovations, or notable details...'
                      : 'Preferred regions, budget, or timing...'
                  }
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full resize-none rounded-xl border border-stone-900/12 bg-[#FAF9F6] px-4 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:border-stone-900 focus:bg-white focus:outline-none"
                />
                {error && (
                  <p className="text-xs text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full bg-stone-900 py-3 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
                >
                  {activeTab === 'sell' ? 'Request Valuation' : 'Send Message'}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface AppDownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function AppDownloadModal({ open, onClose }: AppDownloadModalProps) {
  const [phone, setPhone] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleClose = () => {
    setSent(false);
    setError('');
    setPhone('');
    onClose();
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    setError('');
    setSent(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="app-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white p-7 text-center shadow-2xl"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close app download dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
              <Smartphone className="h-5 w-5" />
            </div>
            <h3
              id="app-modal-title"
              className="mt-4 font-display text-xl font-semibold text-stone-900"
            >
              Get the Realto Mobile App
            </h3>
            <p className="mt-2 text-sm text-stone-600">
              Save favorite homes, compare neighborhood pricing, and schedule
              private viewings from iOS or Android.
            </p>
            {sent ? (
              <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-700/15 p-4 text-xs font-medium text-emerald-800">
                Download link queued for {phone}. Check your messages shortly.
              </div>
            ) : (
              <form onSubmit={handleSend} className="mt-6 space-y-3" noValidate>
                <input
                  type="tel"
                  placeholder="+1 (555) 012-3456"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-full border border-stone-900/15 bg-[#FAF9F6] px-4 py-2.5 text-center text-sm text-stone-900 focus:border-stone-900 focus:bg-white focus:outline-none tabular-nums"
                />
                {error && (
                  <p className="text-xs text-red-600" role="alert">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full bg-stone-900 py-3 text-xs font-semibold text-white hover:bg-stone-800 cursor-pointer"
                >
                  Text Me the Download Link
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  return (
    <AnimatePresence>
      {type && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/55 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close policy dialog"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-stone-900/10 text-stone-700 hover:bg-stone-100 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <h3 className="font-display text-xl font-semibold text-stone-900">
              {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">
              {type === 'privacy'
                ? 'Realto respects your privacy. Inquiry details submitted on this site are used solely to coordinate property tours, seller valuations, and regional market updates. We do not sell personal contact records to third-party advertisers.'
                : 'Listing prices, square footage measurements, and availability displayed on Realto are curated from verified brokerage submissions and are subject to confirmation during formal due diligence.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-stone-900 px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
            >
              Close
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
