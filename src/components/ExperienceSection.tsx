import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface CareerStop {
  id: string;
  period: string;
  title: string;
  organization: string;
  location: string;
  bullets: string[];
  type: 'founder' | 'director' | 'creative' | 'consultant';
}

const journey: CareerStop[] = [
  {
    id: '01',
    period: 'OCT 2023 – PRESENT',
    title: 'FOUNDER & DIRECTOR',
    organization: 'VARIANTAGE INC.',
    location: 'Markham, Ontario',
    type: 'founder',
    bullets: [
      'Founded and lead a digital design studio that has taken 90+ Canadian and international brands from concept to a fully live web and social presence.',
      'Design end-to-end UI/UX prototypes and product flows in Figma & FigJam, validating with clients before a single line of code ships.',
      'Deliver production websites (WordPress/Elementor, React/Next.js) with full domain, hosting, and Google Workspace setup, a complete, client-ready handoff.',
      'Run 10+ concurrent client engagements using AI-powered creative workflows (prompt engineering, generative AI, AI video) to compress timelines without cutting quality.',
      'Manage brand identity, social content, and paid campaign creative for clients across healthcare, hospitality, retail, and nonprofits in Canada, Hong Kong, and India.',
      'Manage 110+ domains and websites on Web Hosting Canada, along with client Google Workspace and Microsoft SharePoint accounts.',
      'Teach graphics and AI-powered multimedia courses as part of a youth-empowerment initiative, with 15+ students certified to date.',
    ],
  },
  {
    id: '02',
    period: 'MAR 2020 – SEP 2023',
    title: 'DIRECTOR, DESIGN & DEVELOPMENT',
    organization: 'VENTURE DEVELOPMENT INSTITUTE',
    location: 'Pickering, Ontario',
    type: 'director',
    bullets: [
      'Directed the design & development function for a business-incubation institute, owning brand and digital output for its portfolio of early-stage ventures.',
      'Built and maintained the institute\'s web presence and UI/UX standards, keeping design consistent across a growing roster of client projects.',
      'Led a small design/dev team through the shift to remote-first delivery in 2020 and 2021, keeping project timelines and client relationships intact.',
      'Introduced repeatable design and branding processes (templates, style guides) that shortened turnaround for new ventures coming through the program.',
      'Acted as the design point of contact for founders, translating early-stage business ideas into usable interfaces and market-ready brand identities.',
      'Set up a 25+ computer online exam room, including its network and intranet, for VDI client Ontario Fire Academy\'s online testing program.',
    ],
  },
  {
    id: '03',
    period: 'MAR 2016 – AUG 2017',
    title: 'CREATIVE HEAD',
    organization: 'CLEAR HEALTH INN',
    location: 'Regina, Saskatchewan',
    type: 'creative',
    bullets: [
      'Owned the full creative output for the business: websites, social campaigns, and graphic design across every age-group audience the brand served.',
      'Designed and built mobile-friendly product websites, produced newsletters and product photography used directly in customer-facing marketing.',
      'Designed course modules and training materials for the company\'s Natural School of Medics program, turning technical content into clear, usable learning material.',
      'Ran weekly strategy sessions with content writers and directors to plan every new product launch.',
      'Worked daily across WordPress, Photoshop, Illustrator, MailChimp, and HTML/CSS to keep design and content moving in sync.',
    ],
  },
  {
    id: '04',
    period: 'MAR 2013 – FEB 2016',
    title: 'CREATIVE TECHNICAL CONSULTANT',
    organization: 'STORM APPLIED TECHNOLOGIES',
    location: 'Regina, Saskatchewan',
    type: 'consultant',
    bullets: [
      'Led creative marketing design across all of Storm\'s interactive print and web projects, hitting every milestone tracked through JIRA.',
      'Designed and built 30+ web templates for Storm\'s BreeZe product, giving new and startup business clients a fast, professional launch path.',
      'Built user-friendly websites in HTML/CSS and standardized client software configuration through the "StormAT Build" process.',
      'Drove office-automation improvements that lifted company-wide productivity by 25%.',
      'Designed and shipped monthly newsletters that directly contributed to new client acquisition.',
    ],
  },
];

const typeColors: Record<CareerStop['type'], string> = {
  founder: '#4A9EFF',
  director: '#6CB4FF',
  creative: '#2A5C8A',
  consultant: '#4A9EFF',
};

export const ExperienceSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedId, setExpandedId] = useState<string | null>('01');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 90%'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative w-full bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black pt-4 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-[#4A9EFF]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto w-full relative z-10">

        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-7"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#4A9EFF]"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
            03 / EXPERIENCE
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              EXPERIENCE &amp;
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090] drop-shadow-[0_8px_25px_rgba(74,158,255,0.35)]">
              CAREER JOURNEY.
            </span>
          </h2>
        </motion.div>

        {/* Minimalist Route Map */}
        <div className="relative w-full">

          {/* Background Track */}
          <div className="absolute left-[19px] md:left-[140px] top-4 bottom-8 w-[1px] bg-[#2A5C8A]/20" />

          {/* Animated Steel Track */}
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] md:left-[140px] top-4 w-[2px] bg-gradient-to-b from-[#4A9EFF] via-[#6CB4FF] to-[#2A5C8A]/10 shadow-[0_0_10px_#4A9EFF] origin-top"
          />

          <div className="space-y-8">
            {journey.map((stop, idx) => {
              const isExpanded = expandedId === stop.id;
              return (
                <motion.div
                  key={stop.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.7, delay: idx * 0.08 }}
                  className="relative flex flex-col md:flex-row items-start group"
                >
                  {/* Desktop Period (Left side) */}
                  <div className="hidden md:block w-[140px] shrink-0 pr-8 pt-0.5 text-right">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#70bbff] group-hover:text-[#4A9EFF] transition-colors">
                      {stop.period}
                    </span>
                  </div>

                  {/* Route Node */}
                  <div className="absolute left-[19px] md:left-[140px] top-1.5 -translate-x-1/2 flex items-center justify-center">
                    <div className="absolute w-6 h-6 rounded-full border border-[#4A9EFF]/0 group-hover:border-[#4A9EFF]/40 group-hover:scale-150 transition-all duration-700 ease-out" />
                    <div
                      className="w-2.5 h-2.5 rounded-full bg-[#060E1A] border transition-colors duration-300 group-hover:shadow-[0_0_12px_currentColor]"
                      style={{ borderColor: typeColors[stop.type] }}
                    />
                  </div>

                  {/* Content */}
                  <div className="ml-14 md:ml-12 pl-2 flex-1">
                    {/* Mobile Period */}
                    <div className="md:hidden mb-1.5">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-[#70bbff]">
                        {stop.period}
                      </span>
                    </div>

                    {/* Location Badge */}
                    <span
                      className="inline-block text-[9px] font-medium tracking-[0.2em] uppercase text-[#4A9EFF] border border-[#4A9EFF]/30 px-2 py-0.5 rounded-sm mb-2"
                      style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                    >
                      {stop.location}
                    </span>

                    {/* Toggle Button */}
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : stop.id)}
                      className="block text-left w-full group/btn"
                      aria-expanded={isExpanded}
                    >
                      <h3
                        className="text-2xl sm:text-3xl tracking-wide text-white group-hover/btn:text-[#A8D4FF] transition-colors mb-1 leading-tight"
                        style={{ fontFamily: "'Bebas Neue', sans-serif" }}
                      >
                        {stop.title}
                      </h3>

                      <div className="flex items-center justify-between">
                        <span
                          className="block text-[10px] font-medium tracking-[0.2em] uppercase text-[#2A5C8A] mb-2"
                          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                        >
                          {stop.organization}
                        </span>
                        <span className="text-[#4A9EFF]/60 text-xs mr-2 mb-2 transition-transform duration-300" style={{ transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                          ↓
                        </span>
                      </div>
                    </button>

                    {/* Expandable Bullets */}
                    <motion.div
                      initial={false}
                      animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 pb-2 pt-1">
                        {stop.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start space-x-2">
                            <span className="text-[#4A9EFF]/60 mt-[3px] shrink-0 text-[10px]">▸</span>
                            <span
                              className="text-xs sm:text-[13px] font-light text-[#7A9AB8] leading-[1.7]"
                              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                            >
                              {bullet}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;