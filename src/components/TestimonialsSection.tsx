import React from 'react';
import { motion } from 'framer-motion';

interface Testimonial {
  id: number;
  initials: string;
  quote: string;
  name: string;
  title: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    initials: 'SC',
    quote:
      'Mujtaba has been instrumental to our growth. Our portfolio exploded with award-calibre designs, and our productivity took off. He never settles for less than professional, on-deadline results.',
    name: 'Scott Carson',
    title: 'President',
    company: 'Storm Applied Technologies',
  },
  {
    id: 2,
    initials: 'AK',
    quote:
      'Mujtaba is creative, reliable, and meticulous, with a genuine out-of-the-box approach to design. Whatever the challenge, his answer is always "yes, I can do it," and he delivers every time.',
    name: 'Atif Khan',
    title: 'Digital Growth & Performance Manager',
    company: '',
  },
  {
    id: 3,
    initials: 'BI',
    quote:
      'Mujtaba\'s strong leadership and interpersonal skills stand out in every project. He inspires the team, holds a high performance standard, and genuinely invests in helping others grow.',
    name: 'Britni Ifill',
    title: 'Strategic Account Manager',
    company: 'Search Engine People Inc.',
  },
  {
    id: 4,
    initials: 'FM',
    quote:
      'A star designer who pays close attention to interface aesthetics and core HCI principles. His passion for the craft shows in everything he builds, and it shows in how usable his designs are.',
    name: 'Fariha Akhtar Mangi',
    title: 'Payments & Fintech Specialist',
    company: '',
  },
  {
    id: 5,
    initials: 'NA',
    quote:
      'During our university days, Mujtaba handled all the UI work on our shared projects. Extremely creative, expert in his domain, and completely reliable for graphic design, logo creation, and front-end polish.',
    name: 'Naveed Nizar Ali',
    title: 'Software Engineer',
    company: 'EROAD',
  },
  {
    id: 6,
    initials: 'AM',
    quote:
      'Mujtaba knows his work down to the smallest detail. As both a fellow student and a freelance designer, he carries out every task with real dedication and responsibility.',
    name: 'Aslam Memon',
    title: 'M365 Regional Tech Lead',
    company: '',
  },
];

// Duplicate for continuous seamless marquee loop
const marqueeStream = [...testimonials, ...testimonials];

export const TestimonialsSection: React.FC = () => {
  return (
    <section
      id="testimonials"
      className="relative w-full bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black pt-16 pb-24 overflow-hidden"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[44rem] bg-[#4A9EFF]/[0.025] rounded-full blur-[190px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[#2A5C8A]/[0.035] rounded-full blur-[160px] pointer-events-none" />

      {/* Header Container */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-20 relative z-10 mb-12">
        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex items-center space-x-4 mb-6"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#4A9EFF]"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
            06 / WHAT LEADERS &amp; COLLABORATORS SAY
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
        </motion.div>

        {/* Section Headline */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h2
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.8rem] tracking-tight uppercase leading-[0.85] select-none"
              style={{ fontFamily: "'Bebas Neue', sans-serif" }}
            >
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0]">
                RESULTS PEOPLE
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090]">
                VOUCH FOR.
              </span>
            </h2>
            <p
              className="text-xs sm:text-[13px] font-light text-[#8AAEC8] tracking-wide mt-3"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              From founders to fellow engineers.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-[10px] font-mono text-[#5A7E9A] uppercase tracking-widest pb-1">
            <span className="w-2 h-2 rounded-full bg-[#4A9EFF] animate-pulse" />
            <span>CONTINUOUS REVIEWS STREAM · HOVER TO PAUSE</span>
          </div>
        </motion.div>
      </div>

      {/* ================= MARQUEE CAROUSEL CONTAINER ================= */}
      <div className="relative w-full overflow-hidden group">
        {/* Soft Fade Masks on Edges */}
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 sm:w-28 lg:w-44 bg-gradient-to-r from-black via-black/85 to-transparent z-20" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 sm:w-28 lg:w-44 bg-gradient-to-l from-black via-black/85 to-transparent z-20" />

        {/* CSS Keyframes for Infinite Smooth Marquee */}
        <style>{`
          @keyframes testimonialsMarquee {
            0% {
              transform: translate3d(0, 0, 0);
            }
            100% {
              transform: translate3d(-50%, 0, 0);
            }
          }
          .marquee-track {
            display: flex;
            width: max-content;
            animation: testimonialsMarquee 42s linear infinite;
            will-change: transform;
          }
          .group:hover .marquee-track {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .marquee-track {
              animation: none;
              overflow-x: auto;
              width: 100%;
              scroll-snap-type: x mandatory;
            }
            .marquee-card {
              scroll-snap-align: start;
            }
          }
        `}</style>

        {/* Continuous Track */}
        <div className="marquee-track py-4 gap-6 px-4">
          {marqueeStream.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="marquee-card relative w-[310px] sm:w-[370px] lg:w-[410px] shrink-0 p-6 sm:p-7 border border-[#2A5C8A]/35 bg-[#060E1A]/90 backdrop-blur-xl rounded-sm shadow-[0_16px_45px_rgba(0,0,0,0.85)] hover:border-[#4A9EFF]/80 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top Accent Hover Glow Line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#4A9EFF]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Corner Precision Marks */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#4A9EFF]/40" />
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#4A9EFF]/40" />
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#4A9EFF]/40" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#4A9EFF]/40" />

              <div>
                {/* Header Row: Quotation mark & Verified badge */}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className="text-3xl text-[#4A9EFF]/40 leading-none select-none font-serif"
                    aria-hidden="true"
                  >
                    “
                  </span>
                  <span
                    className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#4A9EFF]/70 px-2 py-0.5 border border-[#4A9EFF]/20 bg-[#0A182E] rounded-xs"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  >
                    RECOMMENDATION
                  </span>
                </div>

                {/* Quote Content */}
                <p
                  className="text-xs sm:text-[13px] font-light text-[#C8D8E8] leading-[1.8] tracking-wide mb-6"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  {item.quote}
                </p>
              </div>

              {/* Author Attribution */}
              <div className="pt-4 border-t border-[#2A5C8A]/25 flex items-center space-x-3.5">
                {/* Monogram Badge */}
                <div className="w-8 h-8 rounded-full border border-[#4A9EFF]/40 bg-[#0A1A30] text-[#A8D4FF] text-[10px] font-mono font-medium flex items-center justify-center shrink-0 shadow-sm">
                  {item.initials}
                </div>

                <div className="min-w-0">
                  <div
                    className="text-xs font-semibold tracking-[0.16em] uppercase text-white truncate"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  >
                    {item.name}
                  </div>
                  <div
                    className="text-[10px] font-light text-[#6CB4FF]/80 tracking-wide truncate"
                    style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                  >
                    {item.title}
                    {item.company ? ` · ${item.company}` : ''}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Callout */}
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-20 mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <a
          href="https://www.linkedin.com/in/mujtabazia/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 text-[10.5px] font-medium tracking-[0.22em] uppercase text-[#6CB4FF] hover:text-white transition-colors duration-300"
          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
        >
          <span>VIEW ALL RECOMMENDATIONS ON LINKEDIN</span>
          <span className="text-xs text-[#4A9EFF]">↗</span>
        </a>

        <span className="text-[10px] font-mono text-[#5A7E9A]">
          SHOWCASING 6 AUTHENTIC PROFESSIONAL REVIEWS
        </span>
      </div>
    </section>
  );
};

export default TestimonialsSection;
