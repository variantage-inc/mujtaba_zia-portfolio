import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import type { Variants } from 'framer-motion';
import aboutImg from '../assets/about.png';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.15,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

// Animated counter hook
function useCounter(target: number, duration = 2000, inView: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    const frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target, duration, inView]);
  return count;
}

const stats = [
  { value: 20, suffix: '+', label: 'Years Experience', accent: true },
  { value: 90, suffix: '+', label: 'Brands Supported', accent: false },
  { value: 850, suffix: '+', label: 'Designs Created', accent: true },
  { value: 140, suffix: '+', label: 'Websites Managed', accent: false },
];

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
  accent: boolean;
  inView: boolean;
  delay: number;
}

const StatCounter: React.FC<StatCounterProps> = ({ value, suffix, label, accent, inView, delay }) => {
  const [started, setStarted] = useState(false);
  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setStarted(true), delay);
      return () => clearTimeout(t);
    }
  }, [inView, delay]);
  const count = useCounter(value, 2000, started);

  return (
    <div className="flex flex-col">
      <span
        className="text-4xl sm:text-5xl font-light tracking-tight"
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          color: accent ? '#4A9EFF' : '#C8D8E8',
        }}
      >
        {count}{suffix}
      </span>
      <span className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#6A8EA8] mt-0.5"
        style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}>
        {label}
      </span>
    </div>
  );
};

export const ExpertiseSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isCardHovered, setIsCardHovered] = useState(false);
  const [sectionInView, setSectionInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setSectionInView(true); },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Motion Values for 3D tilt
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useMotionValue(200);
  const spotlightY = useMotionValue(200);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [16, -16]), { damping: 18, stiffness: 220 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), { damping: 18, stiffness: 220 });

  const spotlightBg = useTransform(
    [spotlightX, spotlightY],
    ([x, y]) => `radial-gradient(circle 240px at ${x}px ${y}px, rgba(74,158,255,0.22), rgba(42,92,138,0.10), transparent 80%)`
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
    spotlightX.set(e.clientX - rect.left);
    spotlightY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    setIsCardHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="expertise"
      ref={sectionRef}
      className="relative w-screen min-h-screen bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black py-24 lg:py-32 px-6 sm:px-12 lg:px-20 overflow-hidden flex items-center"
    >
      {/* Anchor alias for #about compatibility */}
      <div id="about" className="absolute top-0 left-0 pointer-events-none" />
      {/* Background Glows */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.06, 0.14, 0.06] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 left-1/6 w-[32rem] h-[32rem] bg-[#4A9EFF] rounded-full blur-[160px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.04, 0.10, 0.04] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-1/6 right-1/4 w-[28rem] h-[28rem] bg-[#2A5C8A] rounded-full blur-[170px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto w-full relative z-10">

        {/* Eyebrow Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center space-x-4 mb-4"
        >
          <span
            className="text-[11px] font-medium tracking-[0.35em] uppercase text-[#4A9EFF]"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
           02 / HOW I CREATE IMPACT
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
        </motion.div>

        {/* Main Grid: Content + Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

          {/* ================= LEFT CONTENT (7 COLS) ================= */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            {/* Cinematic Headline */}
            <motion.div variants={fadeUpVariants} className="relative mb-6 select-none">
              <h2
                className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] xl:text-[5.1rem] tracking-tight uppercase leading-[0.88]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0] drop-shadow-[0_4px_10px_rgba(0,0,0,0.85)]">
                  EXPERTISE BACKED BY
                </span>
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090] drop-shadow-[0_8px_25px_rgba(74,158,255,0.3)]">
                  EXPERIENCE &amp; RESULTS.
                </span>
              </h2>
            </motion.div>

            {/* Bio Paragraph */}
            <motion.p
              variants={fadeUpVariants}
              className="text-xs sm:text-sm md:text-[14.5px] font-light text-[#7A9AB8] leading-[1.85] tracking-wide mb-10 max-w-xl"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              For <span className="text-[#C8D8E8] font-medium">20+ years</span> I&apos;ve worked at the intersection of{' '}
              <span className="text-[#C8D8E8] font-medium">UI/UX design and brand graphics</span>, shaping how
              businesses look, feel, and function online. My core craft is clean, usable product design paired with
              the brand and marketing work that gets it seen: logos, web, social, and campaign creative.
              As Founder &amp; Director of <span className="text-[#C8D8E8] font-medium">Variantage</span>, I&apos;ve taken{' '}
              <span className="text-[#C8D8E8] font-medium">90+ brands</span> from a blank page to a working online
              presence. My toolkit stays current on purpose: Figma, Photoshop, Illustrator, WordPress,
              React/Next.js, and <span className="text-[#C8D8E8] font-medium">AI-driven creative workflows</span> that
              compress timelines without cutting quality.
            </motion.p>

            {/* Achievement Metrics Grid */}
            <motion.div
              variants={fadeUpVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 pb-2 border-t border-[#2A5C8A]/25"
            >
              {stats.map((stat, idx) => (
                <StatCounter
                  key={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={stat.label}
                  accent={stat.accent}
                  inView={sectionInView}
                  delay={idx * 150}
                />
              ))}
            </motion.div>
          </motion.div>

          {/* ================= RIGHT PORTRAIT FRAME ================= */}
          <div className="lg:col-span-5 flex items-center justify-center relative perspective-[1400px]">

            {/* Animated Steel Glow Ring */}
            <motion.div
              animate={{
                scale: isCardHovered ? 1.15 : 1,
                opacity: isCardHovered ? 0.30 : 0.12,
                rotate: isCardHovered ? 180 : 0,
              }}
              transition={{ duration: 3, ease: "easeOut" }}
              className="absolute -inset-6 bg-[conic-gradient(from_0deg,#4A9EFF_0%,#2A5C8A_30%,transparent_60%,#4A9EFF_100%)] blur-2xl rounded-3xl pointer-events-none"
            />

            {/* Spark Embers on Hover */}
            {isCardHovered && (
              <>
                <motion.div
                  initial={{ opacity: 0, y: 10, x: -20 }}
                  animate={{ opacity: [0, 1, 0], y: -50, x: -30 }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                  className="absolute top-1/4 -left-6 w-1.5 h-1.5 bg-[#A8D4FF] rounded-full blur-[1px] shadow-[0_0_8px_#4A9EFF] pointer-events-none z-30"
                />
                <motion.div
                  initial={{ opacity: 0, y: 20, x: 20 }}
                  animate={{ opacity: [0, 1, 0], y: -60, x: 40 }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeOut', delay: 0.3 }}
                  className="absolute bottom-1/3 -right-6 w-2 h-2 bg-[#4A9EFF] rounded-full blur-[1px] shadow-[0_0_10px_#4A9EFF] pointer-events-none z-30"
                />
              </>
            )}

            {/* 3D Holographic Card */}
            <motion.div
              ref={cardRef}
              style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={handleMouseLeave}
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative p-3.5 border border-[#2A5C8A]/40 rounded-sm bg-[#060E1A]/80 backdrop-blur-xl shadow-[0_25px_70px_rgba(0,0,0,0.95)] cursor-pointer group transition-colors duration-500 hover:border-[#4A9EFF]/80"
            >
              {/* Laser Border Pulse */}
              <div className="absolute inset-0 rounded-sm pointer-events-none overflow-hidden">
                <motion.div
                  animate={{ x: isCardHovered ? ['-100%', '200%'] : '-100%' }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  className="w-1/2 h-full bg-gradient-to-r from-transparent via-[#4A9EFF]/25 to-transparent skew-x-12"
                />
              </div>

              {/* Corner Steel Brackets */}
              <div className="pointer-events-none">
                <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-[#4A9EFF] transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 shadow-[0_0_10px_rgba(74,158,255,0.4)]" />
                <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-[#4A9EFF] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shadow-[0_0_10px_rgba(74,158,255,0.4)]" />
                <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-[#4A9EFF] transition-transform duration-500 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 shadow-[0_0_10px_rgba(74,158,255,0.4)]" />
                <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-[#4A9EFF] transition-transform duration-500 group-hover:translate-x-0.5 group-hover:translate-y-0.5 shadow-[0_0_10px_rgba(74,158,255,0.4)]" />
              </div>

              {/* Portrait Image: Framed portrait crop zoomed up to pant pocket */}
              <div className="relative overflow-hidden w-full max-w-[370px] aspect-[4/5] bg-black rounded-sm">
                <img
                  src={aboutImg}
                  alt="Mujtaba Zia: UI/UX & Brand Designer"
                  className="w-full h-full object-cover object-top scale-[1.72] origin-[50%_4%] filter brightness-[0.94] contrast-[1.06] saturate-[1.02] group-hover:brightness-105 group-hover:contrast-[1.12] transition-all duration-700 ease-out"
                />

                {/* Mouse-Tracked Spotlight */}
                <motion.div
                  className="absolute inset-0 pointer-events-none mix-blend-overlay transition-opacity duration-300"
                  style={{
                    background: spotlightBg,
                    opacity: isCardHovered ? 1 : 0,
                  }}
                />

                {/* Bottom Film Noir Shadow */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

                {/* Name Signature */}
                <div className="absolute bottom-4 right-4 z-20 select-none">
                  <span
                    className="text-3xl text-[#6CB4FF] drop-shadow-[0_0_12px_rgba(74,158,255,0.5)] transition-colors duration-300 group-hover:text-white"
                    style={{ fontFamily: "'Herr Von Muellerhoff', cursive" }}
                  >
                    Mujtaba
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ExpertiseSection;
