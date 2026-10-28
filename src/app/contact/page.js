'use client';

import { useState } from 'react';
import CutButton from '@/components/CutButton';

export default function ContactPage() {
  const [currency, setCurrency] = useState('INR'); // 'INR' | 'USD'
  const [selectedServices, setSelectedServices] = useState(['ERP Development']);
  const [budgetTier, setBudgetTier] = useState('mid');
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const availableServices = [
    'ERP Development',
    'Custom CRM',
    'Website Engineering',
    'Custom Business Software',
    'Mobile Application',
    'Cloud Architecture',
  ];

  const budgetOptions = {
    INR: [
      { id: 'starter', label: '₹1.5 Lakh - ₹3.5 Lakh', sub: 'MVP / Focused Tool' },
      { id: 'mid', label: '₹3.5 Lakh - ₹8 Lakh', sub: 'Full System / Standard ERP' },
      { id: 'enterprise', label: '₹8 Lakh - ₹25+ Lakh', sub: 'Multi-Plant / Custom Enterprise' },
    ],
    USD: [
      { id: 'starter', label: '$2,500 - $5,000', sub: 'MVP / Focused System' },
      { id: 'mid', label: '$5,000 - $12,000', sub: 'Standard Custom Software' },
      { id: 'enterprise', label: '$12,000 - $35,000+', sub: 'Enterprise Multi-Tier Platform' },
    ],
  };

  const toggleService = (srv) => {
    if (selectedServices.includes(srv)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter((s) => s !== srv));
      }
    } else {
      setSelectedServices([...selectedServices, srv]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 md:pt-44 md:pb-36 bg-[var(--color-ink)]">
      <div className="gutter flex flex-col gap-24">
        {/* Header */}
        <div className="flex flex-col gap-6 max-w-4xl">
          <p className="label text-[var(--color-signal)]">[ Start A Project ]</p>
          <h1 className="display-lg uppercase">
            <span className="text-dual-gradient">Let&apos;s build your system</span><span className="text-[var(--color-signal)]">.</span>
          </h1>
          <p className="text-base md:text-xl text-[var(--color-silver)] leading-relaxed">
            Tell us about your operations, bottlenecks, and timeline. We respond with a practical architecture breakdown and scoping estimate within 24 hours.
          </p>
        </div>

        {/* Main 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: Interactive Scope Form */}
          <div className="lg:col-span-8 bg-[var(--color-coal)] p-8 md:p-14 border border-white/10">
            {submitted ? (
              <div className="py-16 flex flex-col items-center text-center gap-6 animate-in fade-in duration-500">
                <span className="size-16 rounded-full bg-[var(--color-signal)]/20 border border-[var(--color-signal)] flex items-center justify-center text-[var(--color-signal)] text-2xl font-bold">
                  ✓
                </span>
                <h2 className="text-3xl font-extrabold uppercase text-[var(--color-paper)]">
                  Message Received
                </h2>
                <p className="text-sm md:text-base text-[var(--color-silver)] max-w-md">
                  Thank you! Our technical lead will review your project scope and contact you via email or WhatsApp within 24 hours.
                </p>
                <div className="pt-4">
                  <CutButton onClick={() => setSubmitted(false)} variant="outline">
                    Submit Another Inquiry
                  </CutButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-10">
                {/* 1. Services Selection */}
                <div className="flex flex-col gap-4">
                  <label className="label text-[var(--color-paper)]">
                    01 // What kind of system do you need?
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {availableServices.map((srv) => {
                      const isSelected = selectedServices.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`text-xs font-bold uppercase tracking-wider px-4 py-3 border transition-all ${
                            isSelected
                              ? 'bg-[var(--color-signal)] text-[#050505] border-[var(--color-signal)] shadow-[0_0_12px_rgba(41,217,255,0.4)]'
                              : 'bg-white/5 text-[var(--color-silver)] border-white/10 hover:border-white/30'
                          }`}
                        >
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Currency Switcher & Budget Tier */}
                <div className="flex flex-col gap-4 border-t border-white/10 pt-8">
                  <div className="flex items-center justify-between">
                    <label className="label text-[var(--color-paper)]">
                      02 // Approximate Project Budget
                    </label>
                    {/* Currency Switcher */}
                    <div className="inline-flex border border-white/10 p-0.5 bg-black/40">
                      <button
                        type="button"
                        onClick={() => setCurrency('INR')}
                        className={`text-xs font-bold px-3 py-1 uppercase tracking-wider transition-colors ${
                          currency === 'INR'
                            ? 'bg-[var(--color-signal)] text-[#050505]'
                            : 'text-[var(--color-mute)] hover:text-white'
                        }`}
                      >
                        INR (₹)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCurrency('USD')}
                        className={`text-xs font-bold px-3 py-1 uppercase tracking-wider transition-colors ${
                          currency === 'USD'
                            ? 'bg-[var(--color-signal)] text-[#050505]'
                            : 'text-[var(--color-mute)] hover:text-white'
                        }`}
                      >
                        USD ($)
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {budgetOptions[currency].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBudgetTier(opt.id)}
                        className={`p-4 border text-left flex flex-col gap-1 transition-all ${
                          budgetTier === opt.id
                            ? 'border-[var(--color-signal)] bg-[var(--color-signal)]/10 text-white'
                            : 'border-white/10 bg-white/5 text-[var(--color-silver)] hover:border-white/20'
                        }`}
                      >
                        <span className="text-xs font-bold text-[var(--color-paper)]">{opt.label}</span>
                        <span className="text-[0.6875rem] text-[var(--color-mute)] uppercase">{opt.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3. Contact Inputs */}
                <div className="flex flex-col gap-6 border-t border-white/10 pt-8">
                  <label className="label text-[var(--color-paper)]">
                    03 // Your Contact Information
                  </label>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-[var(--color-silver)] uppercase tracking-wider">Your Name *</span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Patel"
                        className="bg-black/40 border border-white/10 px-4 py-3 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-mute)] focus:outline-none focus:border-[var(--color-signal)] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-[var(--color-silver)] uppercase tracking-wider">Work Email *</span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rahul@company.com"
                        className="bg-black/40 border border-white/10 px-4 py-3 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-mute)] focus:outline-none focus:border-[var(--color-signal)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-[var(--color-silver)] uppercase tracking-wider">WhatsApp / Phone *</span>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +91 98765 43210"
                        className="bg-black/40 border border-white/10 px-4 py-3 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-mute)] focus:outline-none focus:border-[var(--color-signal)] transition-colors"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <span className="text-xs text-[var(--color-silver)] uppercase tracking-wider">Company / Industry</span>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="e.g. Solar EPC / Chemical Mfg"
                        className="bg-black/40 border border-white/10 px-4 py-3 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-mute)] focus:outline-none focus:border-[var(--color-signal)] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-xs text-[var(--color-silver)] uppercase tracking-wider">Brief Project Overview</span>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe what your operations do and what pain points you want the software to solve..."
                      className="bg-black/40 border border-white/10 p-4 text-sm text-[var(--color-paper)] placeholder:text-[var(--color-mute)] focus:outline-none focus:border-[var(--color-signal)] transition-colors resize-none"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <CutButton variant="primary" dataCursor="Send">
                    Send Project Inquiry
                  </CutButton>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Direct Channels */}
          <div className="lg:col-span-4 flex flex-col gap-8">
            <div className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-4">
              <span className="label text-[var(--color-signal)]">[ Direct Hotline ]</span>
              <h3 className="text-xl font-bold uppercase text-[var(--color-paper)]">
                Prefer WhatsApp or Direct Call?
              </h3>
              <p className="text-xs text-[var(--color-silver)] leading-relaxed">
                Connect directly with our engineering team for immediate technical consultation or architecture inquiries.
              </p>
              <div className="flex flex-col gap-3 pt-2">
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Chat"
                  className="p-3 bg-white/5 border border-white/10 hover:border-[var(--color-signal)] text-xs font-bold uppercase tracking-wider flex items-center justify-between text-[var(--color-paper)] transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <span className="text-[var(--color-signal)]">→</span>
                </a>
                <a
                  href="tel:+919876543210"
                  data-cursor="Call"
                  className="p-3 bg-white/5 border border-white/10 hover:border-[var(--color-signal)] text-xs font-bold uppercase tracking-wider flex items-center justify-between text-[var(--color-paper)] transition-colors"
                >
                  <span>+91 98765 43210</span>
                  <span className="text-[var(--color-signal)]">→</span>
                </a>
                <a
                  href="mailto:contact@nktechnologies.in"
                  data-cursor="Email"
                  className="p-3 bg-white/5 border border-white/10 hover:border-[var(--color-signal)] text-xs font-bold uppercase tracking-wider flex items-center justify-between text-[var(--color-paper)] transition-colors"
                >
                  <span>contact@nktechnologies.in</span>
                  <span className="text-[var(--color-signal)]">→</span>
                </a>
              </div>
            </div>

            <div className="p-8 bg-[var(--color-coal)] border border-white/10 flex flex-col gap-3">
              <span className="label text-[var(--color-mute)]">[ Location ]</span>
              <h4 className="text-sm font-bold uppercase text-[var(--color-paper)]">
                Engineering Studio
              </h4>
              <p className="text-xs leading-relaxed text-[var(--color-silver)]">
                Gujarat, India.
                <br />
                Serving clients across India, United States, UK, UAE & Australia.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
