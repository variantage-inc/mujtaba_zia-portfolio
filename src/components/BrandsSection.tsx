import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';

type CategoryFilter = 'all' | 'tech' | 'lifestyle' | 'services';

interface Brand {
  id: string;
  name: string;
  url: string;
  urlDisplay: string;
  sector: string;
  filterCat: 'tech' | 'lifestyle' | 'services';
  deliverables: string[];
  description: string;
  accentColor: string;
  glowColor: string;
  emblem: React.ReactNode;
  highlight?: boolean;
}

const brands: Brand[] = [
  {
    id: '01',
    name: 'Variantage Inc.',
    url: 'https://variantage.com',
    urlDisplay: 'variantage.com',
    sector: 'DESIGN STUDIO · VENTURES',
    filterCat: 'tech',
    deliverables: ['Brand Architecture', 'UI/UX Prototyping', 'Web Production'],
    description: 'Full-stack design venture crafting digital identities and production interfaces.',
    accentColor: '#4A9EFF',
    glowColor: 'rgba(74, 158, 255, 0.25)',
    highlight: true,
    emblem: (
      <svg className="w-6 h-6 text-[#4A9EFF]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4l8 16 8-16" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8 4l4 8 4-8" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: '02',
    name: 'DeemPay',
    url: 'https://deempay.com',
    urlDisplay: 'deempay.com',
    sector: 'FINTECH · PAYMENTS',
    filterCat: 'tech',
    deliverables: ['Interface Design', 'Checkout UX', 'Product Launch'],
    description: 'Next-generation payment gateway and merchant dashboard mobile experience.',
    accentColor: '#38BDF8',
    glowColor: 'rgba(56, 189, 248, 0.25)',
    emblem: (
      <svg className="w-6 h-6 text-[#38BDF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="2" y="5" width="20" height="14" rx="3" />
        <path d="M2 10h20" />
        <circle cx="6" cy="15" r="1.5" fill="currentColor" />
        <path d="M14 15h4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: '03',
    name: 'Ontario Fire Academy',
    url: 'https://ontariofireacademy.ca',
    urlDisplay: 'ontariofireacademy.ca',
    sector: 'PUBLIC SAFETY · EDUCATION',
    filterCat: 'services',
    deliverables: ['Institutional Brand', 'Examination Portal', 'LMS Intranet'],
    description: 'Premier firefighter training institution digital presence and examination portal.',
    accentColor: '#F59E0B',
    glowColor: 'rgba(245, 158, 11, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#F59E0B]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2l8 4v6c0 5.5-3.8 10.7-8 12-4.2-1.3-8-6.5-8-12V6l8-4z" />
        <path d="M12 8v8M9 13l3 3 3-3" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: '04',
    name: 'Intelisa',
    url: 'https://intelisa.ca',
    urlDisplay: 'intelisa.ca',
    sector: 'ENTERPRISE TECH · CLOUD',
    filterCat: 'tech',
    deliverables: ['Corporate Identity', 'System Architecture', 'Design System'],
    description: 'B2B enterprise technology infrastructure and intelligent digital platform.',
    accentColor: '#60A5FA',
    glowColor: 'rgba(96, 165, 250, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#60A5FA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <path d="M10 6.5h4M17.5 10v4M6.5 10v7.5a1 1 0 001 1H14" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: '05',
    name: 'Relax N Glow Spa',
    url: 'https://relaxnglowspa.com',
    urlDisplay: 'relaxnglowspa.com',
    sector: 'HEALTH · LUXURY WELLNESS',
    filterCat: 'lifestyle',
    deliverables: ['Luxury Identity', 'Mobile Booking UX', 'E-Commerce'],
    description: 'High-end aesthetic spa and wellness boutique with seamless mobile reservation.',
    accentColor: '#F472B6',
    glowColor: 'rgba(244, 114, 182, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#F472B6]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3c-4.97 0-9 4.03-9 9 0 4.14 2.8 7.63 6.64 8.65.6.11.82-.26.82-.58v-2.02" />
        <path d="M12 3a9 9 0 019 9c0 3.8-2.34 7.07-5.69 8.37" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: '06',
    name: 'Lovely Daycare',
    url: 'https://lovelydaycare.ca',
    urlDisplay: 'lovelydaycare.ca',
    sector: 'CHILDCARE & EDUCATION',
    filterCat: 'services',
    deliverables: ['Visual Identity', 'Parent Portal', 'Enrollment Flow'],
    description: 'Warm, trustworthy early learning centers serving families across Ontario.',
    accentColor: '#FBBF24',
    glowColor: 'rgba(251, 191, 36, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#FBBF24]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
      </svg>
    ),
  },
  {
    id: '07',
    name: 'Gemelit',
    url: 'https://gemelit.com',
    urlDisplay: 'gemelit.com',
    sector: 'MODERN RETAIL · JEWELRY',
    filterCat: 'lifestyle',
    deliverables: ['Brand Direction', 'Storefront UI', 'Merchandising'],
    description: 'Fine bespoke jewelry and premium lifestyle e-commerce digital experience.',
    accentColor: '#67E8F9',
    glowColor: 'rgba(103, 232, 249, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#67E8F9]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M6 3h12l4 7-10 11L2 10l4-7z" />
        <path d="M2 10h20M12 21l-4-11 4-7 4 7-4 11z" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: '08',
    name: 'LifeXS',
    url: 'https://lifexs.ca',
    urlDisplay: 'lifexs.ca',
    sector: 'APPAREL · ACTIVE LIFESTYLE',
    filterCat: 'lifestyle',
    deliverables: ['Creative Direction', 'Campaign Media', 'Lookbook Web'],
    description: 'Designed and developed the complete UI/UX experience for LifeXS, from user flows and wireframes to a modern, responsive interface.',
    accentColor: '#A78BFA',
    glowColor: 'rgba(167, 139, 250, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#A78BFA]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 4l16 16M4 20L20 4" strokeLinecap="round" />
        <circle cx="12" cy="12" r="9" opacity="0.5" />
      </svg>
    ),
  },
  {
    id: '09',
    name: 'HapStr',
    url: 'https://hapstr.ca',
    urlDisplay: 'hapstr.ca',
    sector: 'MOBILE APPS · SAAS',
    filterCat: 'tech',
    deliverables: ['App Architecture', 'UI Micro-Interactions', 'Landing Page'],
    description: 'Modern consumer application interface design and interactive marketing site.',
    accentColor: '#818CF8',
    glowColor: 'rgba(129, 140, 248, 0.22)',
    emblem: (
      <svg className="w-6 h-6 text-[#818CF8]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <rect x="5" y="2" width="14" height="20" rx="4" />
        <path d="M12 18h.01" strokeWidth="3" strokeLinecap="round" />
        <path d="M9 6h6" strokeLinecap="round" opacity="0.6" />
      </svg>
    ),
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.95,
    transition: { duration: 0.25 },
  },
};

export const BrandsSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<CategoryFilter>('all');

  const filteredBrands = brands.filter((brand) => {
    if (activeFilter === 'all') return true;
    return brand.filterCat === activeFilter;
  });

  return (
    <section
      id="clients"
      className="relative w-full bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black pt-20 pb-28 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Ambient Lighting Orbs */}
      <div className="absolute top-1/6 right-1/4 w-[36rem] h-[36rem] bg-[#4A9EFF]/[0.04] rounded-full blur-[190px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/5 w-[30rem] h-[30rem] bg-[#2A5C8A]/[0.04] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-4"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#4A9EFF]"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
            03 / SELECTED CLIENTS &amp; BRANDS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
        </motion.div>

        {/* Section Headline + Narrative */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6"
        >
          <div>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.6rem] tracking-tight uppercase leading-[0.88] select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0]">
                PROVEN BRANDS.
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090]">
                LIVE IN PRODUCTION.
              </span>
            </h2>
          </div>

          <div className="lg:max-w-md">
            <p
              className="text-xs sm:text-[13px] font-light text-[#8AAEC8] leading-[1.8] tracking-wide mb-3"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              Every brand identity, web experience, and production interface below was designed and executed end-to-end personally by Mujtaba Zia.
            </p>
            <div className="flex flex-wrap items-center gap-3 text-[10px] font-mono text-[#5A82A6]">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4A9EFF]" />
                90+ Brands Supported
              </span>
              <span className="text-[#2A5C8A]">·</span>
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]" />
                100% Direct Delivery
              </span>
              <span className="text-[#2A5C8A]">·</span>
              <span>Ontario &amp; Beyond</span>
            </div>
          </div>
        </motion.div>

        {/* Filter Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center gap-2 sm:gap-3 mb-10 pb-4 border-b border-[#2A5C8A]/20"
        >
          {[
            { id: 'all' as CategoryFilter, label: 'ALL BRANDS', count: 9 },
            { id: 'tech' as CategoryFilter, label: 'FINTECH & TECH', count: 4 },
            { id: 'lifestyle' as CategoryFilter, label: 'LIFESTYLE & LUXURY', count: 3 },
            { id: 'services' as CategoryFilter, label: 'SERVICES & EDUCATION', count: 2 },
          ].map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`relative px-4 py-2 text-[10.5px] sm:text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 rounded-sm cursor-pointer ${
                  isActive
                    ? 'text-[#E8F4FF] bg-[#4A9EFF]/15 border border-[#4A9EFF]/70 shadow-[0_0_20px_rgba(74,158,255,0.2)]'
                    : 'text-[#6A8EA8] hover:text-[#C8D8E8] bg-[#060E1A]/60 border border-[#2A5C8A]/30 hover:border-[#4A9EFF]/40'
                }`}
                style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
              >
                <span>{tab.label}</span>
                <span className={`ml-2 text-[9px] font-mono ${isActive ? 'text-[#4A9EFF]' : 'text-[#4A6E8E]'}`}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </motion.div>

        {/* 3-Column Luxury Brand Showcase Grid */}
        <motion.div
          layout
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 items-stretch"
        >
          <AnimatePresence mode="popLayout">
            {filteredBrands.map((brand) => (
              <motion.a
                layout
                key={brand.name}
                href={brand.url}
                target="_blank"
                rel="noopener noreferrer"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                whileHover={{ y: -6, transition: { duration: 0.24, ease: 'easeOut' } }}
                className="relative rounded-lg border border-[#2A5C8A]/35 bg-gradient-to-b from-[#081324]/90 via-[#050C18]/95 to-[#03070E] p-6 sm:p-7 backdrop-blur-xl group transition-all duration-500 hover:border-[#4A9EFF]/80 hover:shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_30px_rgba(74,158,255,0.14)] flex flex-col justify-between overflow-hidden cursor-pointer"
                aria-label={`Visit ${brand.name} website at ${brand.urlDisplay}`}
              >
                {/* Ambient Radial Accent Glow on Card Hover */}
                <div
                  className="absolute -top-24 -right-24 w-52 h-52 rounded-full blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700 pointer-events-none"
                  style={{ backgroundColor: brand.accentColor }}
                />

                {/* Subtle Laser Accent Flare on Top Edge */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#4A9EFF]/0 to-transparent group-hover:via-[#4A9EFF] transition-all duration-500" />

                {/* Top Row: Brand Emblem + Sector + Live Status */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    {/* Brand Emblem Icon Frame */}
                    <div
                      className="w-11 h-11 rounded-md flex items-center justify-center border border-[#2A5C8A]/40 bg-[#060E1A] shadow-inner group-hover:border-[#4A9EFF]/60 transition-colors duration-300"
                      style={{
                        boxShadow: `0 0 16px ${brand.glowColor}`,
                      }}
                    >
                      {brand.emblem}
                    </div>

                    {/* Sector Tag & Live Badge */}
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#6A94B8] group-hover:text-[#A8D4FF] transition-colors"
                        style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                      >
                        {brand.sector}
                      </span>
                      <span className="flex items-center gap-1 text-[8.5px] font-mono px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                        LIVE
                      </span>
                    </div>
                  </div>

                  {/* Brand Title */}
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3
                      className="text-2xl sm:text-[1.75rem] font-normal tracking-wide text-white group-hover:text-[#C8E4FF] transition-colors leading-tight"
                      style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                    >
                      {brand.name}
                    </h3>
                    <span className="text-[10px] font-mono text-[#4A6E8E] group-hover:text-[#4A9EFF] transition-colors">
                      {brand.id}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-xs sm:text-[12.5px] font-light text-[#7A9AB8] leading-[1.75] tracking-wide mb-5 group-hover:text-[#9BBED8] transition-colors"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  >
                    {brand.description}
                  </p>

                  {/* Deliverables Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {brand.deliverables.map((item) => (
                      <span
                        key={item}
                        className="text-[9.5px] font-medium tracking-[0.12em] uppercase px-2.5 py-1 rounded-xs bg-[#0A182E]/70 border border-[#2A5C8A]/35 text-[#8AAEC8] group-hover:border-[#4A9EFF]/40 group-hover:text-[#C8D8E8] transition-colors"
                        style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Direct Link & Interactive Launch CTA */}
                <div className="mt-auto pt-4 border-t border-[#2A5C8A]/25 flex items-center justify-between gap-3">
                  <span
                    className="text-[11.5px] font-mono text-[#5A82A6] group-hover:text-[#E8F4FF] transition-colors"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  >
                    {brand.urlDisplay}
                  </span>

                  <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-sm border border-[#2A5C8A]/50 bg-[#060E1A] group-hover:border-[#4A9EFF] group-hover:bg-[#4A9EFF] text-[#8AAEC8] group-hover:text-black transition-all duration-300 shrink-0 font-medium">
                    <span
                      className="text-[9.5px] tracking-[0.2em] uppercase"
                      style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                    >
                      VISIT SITE
                    </span>
                    <span className="text-xs transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300">
                      ↗
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Studio Banner (Clean, Minimal Callout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-6 sm:p-8 rounded-lg border border-[#2A5C8A]/35 bg-gradient-to-r from-[#060E1A] via-[#081427] to-[#060E1A] flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div>
            <span
              className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#4A9EFF] block mb-1"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              // CLIENT ENGAGEMENT GUARANTEE
            </span>
            <p
              className="text-sm sm:text-base text-white font-normal leading-snug"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              Ready to elevate your brand identity or scale your product experience?
            </p>
            <p className="text-xs text-[#7A9AB8] font-light mt-1">
              Available for select senior contracts, advisory, and creative leadership in Toronto and remote worldwide.
            </p>
          </div>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            className="px-6 py-3 border border-[#4A9EFF] bg-[#4A9EFF]/10 hover:bg-[#4A9EFF] text-[#E8F4FF] hover:text-black text-[11px] font-medium tracking-[0.24em] uppercase transition-all duration-300 rounded-sm shrink-0 whitespace-nowrap shadow-[0_0_20px_rgba(74,158,255,0.2)]"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
            START A PROJECT →
          </motion.a>
        </motion.div>

      </div>
    </section>
  );
};

export default BrandsSection;
