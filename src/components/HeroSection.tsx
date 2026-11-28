import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import type { MotionValue, Variants } from 'framer-motion';
import portrait from '../assets/hero-portrait-suit.png';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.6 },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 1.1, ease: EASE_OUT },
  },
};

const navItems = [
  { name: 'HOME', href: '#' },
  { name: 'EXPERTISE', href: '#expertise' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'CLIENTS', href: '#clients' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'TESTIMONIALS', href: '#testimonials' },
];

const verdana = { fontFamily: "'Verdana', Geneva, sans-serif" };
const bebas = { fontFamily: "'Bebas Neue', sans-serif" };

const WORD = 'MUJTABA'.split('');

/* ------------------------------------------------------------------ */
/*  Skill pills                                                        */
/* ------------------------------------------------------------------ */

const Icon: React.FC<{ d: string }> = ({ d }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-3.5 w-3.5"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.8}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

const skills = [
  { label: 'UI/UX Design', icon: 'M3 4h18v16H3zM3 9h18M9 9v11' },
  { label: 'Brand Identity', icon: 'M12 19l7-7 3 3-7 7-3-3zM18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5zM2 2l7.6 7.6M11 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' },
  { label: 'Graphic Design', icon: 'M12 2a10 10 0 1 0 0 20c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A5.7 5.7 0 0 0 22 9.7C22 5.4 17.5 2 12 2zM6.5 12.5h.01M9.5 7.5h.01M14.5 7.5h.01M17.5 11.5h.01' },
  { label: 'Web Design', icon: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20' },
  // code brackets
  { label: 'Vibe Coder', icon: 'M16 18l6-6-6-6M8 6l-6 6 6 6M14 4l-4 16' },
  { label: 'SEO & Marketing', icon: 'M22 7l-8.5 8.5-5-5L2 17M16 7h6v6' },
  // spark burst
  { label: 'Claude Expert', icon: 'M12 2v6M12 16v6M2 12h6M16 12h6M4.9 4.9l4.2 4.2M14.9 14.9l4.2 4.2M19.1 4.9l-4.2 4.2M9.1 14.9l-4.2 4.2' },
];

/* ------------------------------------------------------------------ */
/*  Cursor dot (own state, so pointer moves don't re-render the hero)  */
/* ------------------------------------------------------------------ */

const CursorDot: React.FC = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      setHovering(!!t?.closest?.('#hero a, #hero button'));
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  if (pos.x < 0) return null;
  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 rounded-full border border-[#4A9EFF]/40 backdrop-blur-[1px]"
      animate={{
        x: pos.x - (hovering ? 24 : 5),
        y: pos.y - (hovering ? 24 : 5),
        width: hovering ? 48 : 10,
        height: hovering ? 48 : 10,
        backgroundColor: hovering ? 'rgba(74, 158, 255, 0.12)' : 'rgba(200, 216, 232, 0.95)',
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.5 }}
    />
  );
};

/* ------------------------------------------------------------------ */
/*  Wordmark: flat, faded letters, vertically centred. On load each    */
/*  letter rises out of the floor; then a soft band of light sweeps    */
/*  across the word every few seconds. Letters drift apart on scroll.  */
/* ------------------------------------------------------------------ */

const wordFill: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(180deg, rgba(255,255,255,0.11) 0%, rgba(255,255,255,0.065) 55%, rgba(255,255,255,0.025) 100%)',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
};

const Wordmark: React.FC<{ progress: MotionValue<number>; motionOK: boolean }> = ({ progress, motionOK }) => {
  const ref = useRef<HTMLDivElement>(null);
  useMotionValueEvent(progress, 'change', (v) => ref.current?.style.setProperty('--p', v.toFixed(4)));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center [perspective:1400px]"
    >
      <div
        ref={ref}
        style={{ '--p': 0 } as React.CSSProperties}
        className="relative whitespace-nowrap uppercase leading-[0.8] tracking-[-0.01em] text-[31vw] sm:text-[27vw] lg:text-[24.5vw]"
      >
        <span className="relative inline-flex" style={bebas}>
          {WORD.map((ch, i) => {
            const d = i - (WORD.length - 1) / 2; // -3..3 from centre
            return (
              // Outer span: scroll-out drift (driven by --p)
              <span
                key={i}
                className="relative inline-block will-change-transform"
                style={{
                  transform: `translate3d(calc(var(--p) * ${d * 15}vw), calc(var(--p) * ${Math.abs(d) * -6}vh), calc(var(--p) * ${-Math.abs(d) * 120}px)) rotateY(calc(var(--p) * ${d * 28}deg))`,
                  opacity: `calc(1 - var(--p) * 0.85)` as unknown as number,
                }}
              >
                {/* Inner span: intro, each letter rises out of an invisible floor */}
                <motion.span
                  className="inline-block"
                  style={wordFill}
                  initial={motionOK ? { y: '35%', clipPath: 'inset(100% 0% 0% 0%)' } : false}
                  animate={{ y: '0%', clipPath: 'inset(0% 0% 0% 0%)' }}
                  transition={{ duration: 2.1, ease: EASE_OUT, delay: 0.3 + Math.abs(d) * 0.16 }}
                >
                  {ch}
                </motion.span>
              </span>
            );
          })}
        </span>

      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

export const HeroSection: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [covered, setCovered] = useState(false);
  const [motionOK] = useState(
    () => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  /* ---------- Scroll-out: hero is pinned, next section slides over it ---------- */
  const { scrollY } = useScroll();
  const rawProgress = useMotionValue(0);
  const progress = useSpring(rawProgress, { stiffness: 140, damping: 30, mass: 0.35 });
  useMotionValueEvent(scrollY, 'change', (v) => {
    const vh = window.innerHeight;
    if (motionOK) rawProgress.set(Math.min(Math.max(v / vh, 0), 1));
    setCovered(v > vh * 1.05);
  });

  const stageScale = useTransform(progress, [0, 1], [1, 0.84]);
  const stageRadius = useTransform(progress, [0, 1], [0, 44]);
  const stageY = useTransform(progress, [0, 1], ['0vh', '-3vh']);
  const dim = useTransform(progress, [0.05, 1], [0, 0.8]);
  const portraitScale = useTransform(progress, [0, 1], [1, 1.22]);
  const portraitY = useTransform(progress, [0, 1], ['0%', '-7%']);
  const copyY = useTransform(progress, [0, 0.45], [0, -110]);
  const copyOpacity = useTransform(progress, [0, 0.4], [1, 0]);
  const copyBlur = useTransform(progress, [0, 0.4], ['blur(0px)', 'blur(10px)']);
  const pillsY = useTransform(progress, [0, 0.4], [0, 70]);
  const pillsOpacity = useTransform(progress, [0, 0.35], [1, 0]);
  const pillsSpread = useTransform(progress, [0, 0.4], ['0.5rem', '3rem']);
  const scanTop = useTransform(progress, [0.08, 0.85], ['100%', '-2%']);
  const scanOpacity = useTransform(progress, [0.05, 0.15, 0.75, 0.9], [0, 1, 1, 0]);

  // Close mobile menu on outside click / Escape
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    document.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <section
      id="hero"
      className={`${motionOK ? 'sticky top-0' : 'relative'} z-0 h-[100svh] min-h-[640px] w-full overflow-hidden bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black cursor-none`}
    >
      <CursorDot />

      {/* Stage: everything that shrinks into a card as the next section rises */}
      <motion.div
        className="relative flex h-full w-full origin-top flex-col overflow-hidden bg-[#050505]"
        style={{
          scale: stageScale,
          y: stageY,
          borderRadius: stageRadius,
          visibility: covered ? 'hidden' : 'visible',
        }}
      >
        <Wordmark progress={progress} motionOK={motionOK} />

        {/* ================= PORTRAIT ================= */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 bottom-0 top-0 z-10 origin-bottom"
          style={{ scale: portraitScale, y: portraitY }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, ease: EASE_OUT, delay: 0.2 }}
            className="absolute bottom-[30%] left-1/2 h-[50%] aspect-[1448/1086] -translate-x-[56%] sm:bottom-0 sm:h-[78%] lg:h-[88%]"
          >
            {/* Outer mask: soft top edge and a long fade off the bottom */}
            <div
              className="absolute inset-0"
              style={{
                maskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 62%, transparent 97%)',
                WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 12%, #000 62%, transparent 97%)',
              }}
            >
              {/* Inner mask follows head + shoulders so the backdrop falls away */}
              {/* The photo exactly as supplied: no tint, no filters */}
              <div className="absolute inset-0" style={{ maskImage: subjectMask, WebkitMaskImage: subjectMask }}>
                <img
                  src={portrait}
                  alt="Mujtaba Zia, UI/UX and brand designer"
                  className="h-full w-full select-none object-cover"
                  draggable={false}
                  fetchPriority="high"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Floor fade so the photo and pills sit on a dark base */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[28%] bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent"
        />

        {/* ================= NAVBAR ================= */}
        <motion.header
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE_OUT }}
          className="relative z-40 mx-auto w-full max-w-7xl px-4 pt-4 sm:px-8 sm:pt-6"
        >
          <div
            className="flex items-center justify-between rounded-full border border-white/[0.07] bg-[#0A0D12]/80 py-2 pl-6 pr-2 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] backdrop-blur-md sm:pl-8"
            style={verdana}
          >
            <div className="flex items-center">
              <a
                href="#"
                className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#E8F4FF] hover:opacity-75 transition-opacity"
                aria-label="Mujtaba Zia - Home"
              >
                MUJTABA.
              </a>

              <nav
                className="ml-10 hidden items-center gap-6 text-[10.5px] font-light uppercase tracking-[0.22em] text-[#8AAEC8] lg:flex xl:ml-14 xl:gap-8 xl:text-[11px]"
                aria-label="Main navigation"
              >
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    className="group relative py-1 transition-colors duration-300 hover:text-white"
                  >
                    {item.name}
                    <span className="absolute bottom-0 left-0 h-px w-0 bg-[#4A9EFF]/70 transition-all duration-300 group-hover:w-full" />
                  </a>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="#contact"
                className="group hidden items-center gap-2 rounded-full border border-[#4AB4FF]/60 bg-[#071a33] px-5 py-2.5 text-[10.5px] font-medium uppercase tracking-[0.22em] text-white shadow-[0_0_14px_rgba(0,160,255,0.45),0_0_36px_rgba(0,120,255,0.25),inset_0_0_12px_rgba(0,170,255,0.18)] transition-shadow duration-300 hover:shadow-[0_0_18px_rgba(0,180,255,0.7),0_0_50px_rgba(0,140,255,0.4),inset_0_0_14px_rgba(0,180,255,0.25)] sm:flex"
              >
                <span>LET&apos;S TALK</span>
                <span className="text-xs transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
              </a>

              {/* Mobile / tablet hamburger */}
              <button
                className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-white/10 bg-white/[0.03] lg:hidden"
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
                aria-controls="hero-mobile-menu"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen((v) => !v);
                }}
              >
                <span className={`block h-px w-4 bg-[#E8F4FF] transition-all duration-300 ${menuOpen ? 'translate-y-[6px] rotate-45' : ''}`} />
                <span className={`block h-px w-4 bg-[#E8F4FF] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-px w-4 bg-[#E8F4FF] transition-all duration-300 ${menuOpen ? '-translate-y-[6px] -rotate-45' : ''}`} />
              </button>
            </div>
          </div>

          {/* Mobile menu */}
          <AnimatePresence>
            {menuOpen && (
              <motion.div
                id="hero-mobile-menu"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                onClick={(e) => e.stopPropagation()}
                className="absolute right-4 top-[calc(100%+0.5rem)] flex min-w-[220px] flex-col gap-1 rounded-3xl border border-white/[0.08] bg-[#0A0D12]/95 p-3 shadow-xl backdrop-blur-xl sm:right-8 lg:hidden"
                style={verdana}
              >
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-full px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-[#8AAEC8] transition-colors hover:bg-white/[0.05] hover:text-white"
                  >
                    {item.name}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-1 rounded-full border border-[#4AB4FF]/60 bg-[#071a33] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.24em] text-white shadow-[0_0_14px_rgba(0,160,255,0.4)] sm:hidden"
                >
                  LET&apos;S TALK ↗
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>

        {/* ================= TAGLINE + CTA ================= */}
        <motion.div
          className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pb-4 sm:px-12 lg:justify-center lg:pb-24"
          style={{ y: copyY, opacity: copyOpacity, filter: copyBlur }}
        >
          <motion.div variants={containerVariants} initial="hidden" animate="visible" className="max-w-[19rem] sm:max-w-[21rem]">
            <motion.p
              variants={fadeUpVariants}
              className="mb-3 flex items-center gap-2.5 text-[10px] uppercase tracking-[0.3em] text-[#5CC8FF]"
              style={verdana}
            >
              <span className="h-px w-6 bg-[#5CC8FF]/70" />
              UI/UX &amp; Brand Designer
            </motion.p>
            <motion.p
              variants={fadeUpVariants}
              className="mb-7 text-[13.5px] font-light leading-[1.75] text-[#B9CCE0] [text-shadow:0_1px_12px_rgba(3,4,5,0.95)] sm:text-[14.5px]"
              style={verdana}
            >
              Interfaces and brands engineered for <span className="text-white">conversion and ROI</span>, trusted by{' '}
              <span className="text-white">90+ brands</span> over <span className="text-white">20+ years</span>.
            </motion.p>

            {/* Metallic dark CTA */}
            <motion.a
              variants={fadeUpVariants}
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-[#0C0D10] bg-[linear-gradient(180deg,#3B4048_0%,#22262C_46%,#111317_54%,#1E2227_100%)] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F2F5F8] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(255,255,255,0.14)] transition-shadow duration-300 hover:shadow-[0_14px_34px_-6px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.2)]"
              style={verdana}
            >
              {/* Brushed-metal sheen that sweeps across on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-[320%]"
              />
              <span className="relative">Book a Call</span>
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[linear-gradient(180deg,#F4F6F9,#A8AFB8)] text-sm text-[#111317] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:rotate-45">
                ↗
              </span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ================= SKILL PILLS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1, ease: EASE_OUT }}
          className="relative z-20 w-full pb-[70px] sm:pb-[78px]"
        >
          <motion.ul
            className="mx-auto flex w-full max-w-[90rem] overflow-x-auto px-6 [scrollbar-width:none] sm:px-12 xl:justify-center xl:overflow-visible [&::-webkit-scrollbar]:hidden"
            style={{ y: pillsY, opacity: pillsOpacity, columnGap: pillsSpread }}
            aria-label="Services"
          >
            {skills.map((s) => (
              <li
                key={s.label}
                className="flex shrink-0 items-center gap-2 rounded-full bg-[#0D0D0E]/85 px-3.5 py-2 text-[10px] uppercase tracking-[0.12em] text-white backdrop-blur-md xl:px-4 xl:text-[10.5px]"
                style={verdana}
              >
                <span className="text-[#8FD0FF]">
                  <Icon d={s.icon} />
                </span>
                {s.label}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        {/* ================= SCROLL-OUT FX ================= */}
        {/* Scan line sweeping up the card as it recedes */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 z-30 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent shadow-[0_0_16px_3px_rgba(255,255,255,0.18)]"
          style={{ top: scanTop, opacity: scanOpacity }}
        />
        {/* Dims the card as the next section covers it */}
        <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-30 bg-black" style={{ opacity: dim }} />
      </motion.div>
    </section>
  );
};

// Portrait mask, as fractions of the photo frame: an oval around the head and a
// wide one for the shoulders, unioned. Tuned to hero-portrait-suit.png.
const subjectMask = [
  'radial-gradient(ellipse 17% 30% at 54% 31%, #000 62%, transparent 100%)',
  'radial-gradient(ellipse 44% 56% at 56% 100%, #000 62%, transparent 100%)',
].join(', ');

export default HeroSection;
