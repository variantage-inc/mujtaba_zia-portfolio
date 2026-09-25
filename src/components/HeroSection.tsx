import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import logoWhite from '../assets/svg_logo-white.svg';

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.16,
      delayChildren: 0.2,
    },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.1,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const navItems = [
  { name: 'EXPERTISE', href: '#expertise' },
  { name: 'EXPERIENCE', href: '#experience' },
  { name: 'CLIENTS', href: '#clients' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'TESTIMONIALS', href: '#testimonials' },
];

export const HeroSection: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Close mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = () => setMenuOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [menuOpen]);

  return (
    <section
      id="hero"
      className="relative w-screen h-screen overflow-hidden bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black cursor-none"
    >
      {/* ================= 1. CHROME BLUE CUSTOM CURSOR ================= */}
      {cursorPos.x >= 0 && (
        <motion.div
          className="fixed top-0 left-0 pointer-events-none z-50 rounded-full border border-[#4A9EFF]/40 flex items-center justify-center backdrop-blur-[1px]"
          animate={{
            x: cursorPos.x - (isHovered ? 24 : 5),
            y: cursorPos.y - (isHovered ? 24 : 5),
            width: isHovered ? 48 : 10,
            height: isHovered ? 48 : 10,
            backgroundColor: isHovered
              ? 'rgba(74, 158, 255, 0.12)'
              : 'rgba(200, 216, 232, 0.95)',
          }}
          transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.5 }}
        />
      )}

      {/* ================= 2. FIXED VIDEO LAYER ================= */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none bg-black flex items-center justify-end">
        <video
          key="hero-video-v4"
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full md:w-auto max-w-none object-cover md:object-contain object-center md:object-right"
          style={{ imageRendering: 'auto' }}
          aria-hidden="true"
        >
          <source src="/videos/hero.mp4?v=4" type="video/mp4" />
        </video>

        {/* Seamless Soft Left Edge Blend */}
        <div className="absolute inset-y-0 left-0 w-full sm:w-2/3 md:w-1/2 bg-gradient-to-r from-black via-black/85 to-transparent pointer-events-none" />

        {/* Chrome Blue ambient glow on video side */}
        <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-[#4A9EFF]/[0.03] to-transparent pointer-events-none" />

        {/* ================= 3. LOGO WATERMARK ================= */}
        <div
          className="absolute pointer-events-none flex items-center justify-center z-10"
          style={{
            bottom: 'clamp(1.5rem, 5vh, 4rem)',
            right: 'clamp(1rem, 3vw, 4rem)',
          }}
        >
          <div className="relative flex items-center justify-center">
            {/* Subtle soft backdrop for logo legibility */}
            <div
              className="absolute rounded-full bg-black/60 blur-md pointer-events-none"
              style={{
                width: 'clamp(6rem, 9vw, 8rem)',
                height: 'clamp(6rem, 9vw, 8rem)',
              }}
            />

            <motion.div
              animate={{
                y: [-2, 2, -2],
                scale: [1, 1.02, 1],
              }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative flex items-center justify-center"
            >
              <img
                src={logoWhite}
                alt="Mujtaba Zia"
                style={{
                  width: 'clamp(4.5rem, 7vw, 6.5rem)',
                  height: 'clamp(4.5rem, 7vw, 6.5rem)',
                }}
                className="object-contain drop-shadow-[0_0_12px_rgba(74,158,255,0.2)] opacity-75"
              />
            </motion.div>
          </div>
        </div>
      </div>

      {/* ================= 4. CONTENT LAYER ================= */}
      <div className="relative z-10 flex flex-col justify-between h-full w-full px-6 sm:px-12 lg:px-16 pt-6 pb-8 pointer-events-none">

        {/* Navigation Bar */}
        <header className="relative flex items-center justify-between w-full pointer-events-auto">
          <a
            href="#"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="text-xs sm:text-sm font-semibold tracking-[0.35em] uppercase text-[#C8D8E8] hover:opacity-75 transition-opacity"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            aria-label="Mujtaba Zia - Home"
          >
            MUJTABA.
          </a>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center space-x-8 lg:space-x-10 text-[11px] tracking-[0.24em] font-light uppercase text-[#8AAEC8] absolute left-1/2 -translate-x-1/2"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            aria-label="Main navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="relative group py-1 transition-colors duration-300 hover:text-[#E8F4FF]"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#4A9EFF]/50 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 space-y-1.5 z-50"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={(e) => { e.stopPropagation(); setMenuOpen((v) => !v); }}
          >
            <span className={`block w-5 h-[1px] bg-[#C8D8E8] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[5px]' : ''}`} />
            <span className={`block w-5 h-[1px] bg-[#C8D8E8] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1px] bg-[#C8D8E8] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[5px]' : ''}`} />
          </button>

          {/* Mobile Menu Dropdown */}
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute top-12 right-0 bg-[#060E1A]/95 backdrop-blur-xl border border-[#2A5C8A]/40 rounded-sm py-4 px-6 flex flex-col space-y-4 min-w-[180px] shadow-xl z-50"
            >
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#8AAEC8] hover:text-[#E8F4FF] transition-colors"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  {item.name}
                </a>
              ))}
            </motion.div>
          )}

          {/* Right Action: Desktop */}
          <a
            href="#contact"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="hidden md:flex group items-center space-x-2 text-[11px] tracking-[0.22em] font-light uppercase py-2 px-4 border border-[#2A5C8A]/50 hover:border-[#4A9EFF] text-[#C8D8E8] transition-all duration-300 backdrop-blur-sm"
            style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
          >
            <span>LET&apos;S TALK</span>
            <span className="transform transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-xs">
              ↗
            </span>
          </a>
        </header>

        {/* Main Hero Row */}
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between w-full pt-4 pb-2 my-auto">

          {/* LEFT: Headline & Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-sm sm:max-w-md md:max-w-lg lg:max-w-[40rem] xl:max-w-[44rem] pointer-events-auto z-20"
          >
            {/* Massive Condensed Headline: Equalized Lines */}
            <motion.div variants={fadeUpVariants} className="relative mb-5 select-none">
              <h1
                className="text-4xl sm:text-5xl md:text-[5rem] lg:text-[5.1rem] xl:text-[6rem] tracking-tight uppercase leading-[0.88]"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {/* Line 1 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                  I DESIGN UI/UX
                </span>

                {/* Line 2 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090] drop-shadow-[0_8px_25px_rgba(74,158,255,0.35)]">
                  THAT WORKS, AND
                </span>

                {/* Line 3 */}
                <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#6CB4FF] via-[#2A5C8A] to-[#0A1E38] drop-shadow-[0_10px_30px_rgba(74,158,255,0.3)]">
                  BRANDS THAT LAST
                </span>
              </h1>
            </motion.div>

            {/* Role Subtitle: Minimal */}
            <motion.div variants={fadeUpVariants} className="mb-5">
              <div className="flex items-center">
                <p
                  className="text-[11.5px] sm:text-[12.5px] md:text-[12.5px] font-normal tracking-[0.2em] uppercase text-[#8AAEC8]"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
                >
                  UI/UX Designer
                  <span className="text-[#4A9EFF] mx-2.5 text-[16px] leading-none align-middle">·</span>
                  Brand &amp; Graphics Designer
                </p>
              </div>
            </motion.div>

            {/* Description: Minimal */}
            <motion.div
              variants={fadeUpVariants}
              className="mb-8 max-w-md"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              <p className="text-[12px] sm:text-[13px] font-light text-[#7A9AB8] leading-[1.85] tracking-wide">
                Bringing your vision to life with precision and passion.{' '}
                <span className="text-[#4A9EFF]">11+ years</span> designing in Canada,{' '}
                <span className="text-[#4A9EFF]">10+ years</span> beyond, for{' '}
                <span className="text-[#4A9EFF]">90+ brands</span> and counting.
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeUpVariants}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 mb-6"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              {/* Explore My Work CTA */}
              <motion.a
                href="#clients"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center justify-center space-x-2.5 px-6 sm:px-7 py-3.5 border border-[#4A9EFF]/70 bg-[#060E1A]/90 hover:border-[#4A9EFF] hover:bg-[#0A182E] text-[#E8F4FF] text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_0_25px_rgba(74,158,255,0.18)]"
                aria-label="Explore My Work: Jump to Clients Section"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#4A9EFF]/50 to-transparent pointer-events-none" />
                <span>EXPLORE MY WORK</span>
                <span className="text-xs">↗</span>
              </motion.a>

              {/* Download Resume Button */}
              <motion.a
                href="/Resume_MujtabaZia.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="Resume_MujtabaZia.pdf"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                whileHover={{ scale: 1.02 }}
                className="relative inline-flex items-center justify-center space-x-2 px-6 sm:px-7 py-3.5 border border-[#2A5C8A]/60 bg-[#060E1A]/60 hover:border-[#4A9EFF]/70 hover:text-white text-[#8AAEC8] text-[11px] font-medium tracking-[0.2em] uppercase transition-all duration-300 backdrop-blur-sm"
                aria-label="Download Mujtaba Zia Resume"
              >
                <span>DOWNLOAD RESUME</span>
                <span className="text-xs">↓</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* RIGHT: Floating Quote Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex flex-col items-start pointer-events-auto pr-8 xl:pr-12 mr-2 z-20 select-none"
          >
            {/* Quote Mark */}
            <span className="text-xl text-[#4A9EFF] leading-none font-serif mb-2">"</span>

            {/* Quote */}
            <div
              className="text-[9.5px] font-light tracking-[0.1em] text-[#8AAEC8] leading-[1.85] mb-3 max-w-[240px]"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              A star designer who pays close attention to interface aesthetics and core HCI principles. His passion for the craft shows in everything he builds and it shows in how usable his designs are.
            </div>

            {/* Chrome Blue Accent Line */}
            <div className="w-28 h-[1px] bg-gradient-to-r from-[#4A9EFF] via-[#6CB4FF]/70 to-transparent shadow-[0_0_8px_rgba(74,158,255,0.4)] mb-2" />

            {/* Attribution */}
            <div
              className="text-[8.5px] font-medium tracking-[0.16em] uppercase text-[#70bbff]"
              style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
            >
              Fariha Akhtar · Payments &amp; Fintech Specialist
            </div>
          </motion.div>
        </div>

        {/* Bottom Spacer */}
        <div className="h-2" />
      </div>
    </section>
  );
};

export default HeroSection;