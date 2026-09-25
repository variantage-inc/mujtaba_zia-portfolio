import React, { useState } from 'react';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  id: string;
  title: string;
  badge: string;
  skills: Skill[];
}

const skillCategories: SkillCategory[] = [
  {
    id: 'design',
    title: 'DESIGN',
    badge: 'CREATIVE CRAFT',
    skills: [
      { name: 'Figma (UI/UX)', level: 100 },
      { name: 'Canva', level: 100 },
      { name: 'Adobe Photoshop', level: 90 },
      { name: 'Framer', level: 75 },
      { name: 'Adobe Illustrator', level: 60 },
    ],
  },
  {
    id: 'web',
    title: 'WEB & MARKETING',
    badge: 'DIGITAL PRESENCE',
    skills: [
      { name: 'WordPress', level: 95 },
      { name: 'HTML5 / CSS3', level: 90 },
      { name: 'Meta Business Suite', level: 80 },
      { name: 'CapCut Video Editing', level: 80 },
      { name: 'SEO, AEO & SEM', level: 70 },
    ],
  },
  {
    id: 'ai',
    title: 'AI & EMERGING TOOLS',
    badge: 'MODERN WORKFLOW',
    skills: [
      { name: 'Claude Design', level: 90 },
      { name: 'Generative AI', level: 90 },
      { name: 'Prompt Engineering', level: 90 },
      { name: 'ChatGPT & Gemini', level: 90 },
      { name: 'AI Video Creation', level: 85 },
      { name: 'Claude Code', level: 80 },
    ],
  },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

const SkillBar: React.FC<{ skill: Skill; index: number }> = ({ skill, index }) => {
  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <span
          className="text-[11px] font-medium tracking-[0.14em] text-[#C8D8E8] group-hover:text-white transition-colors"
          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
        >
          {skill.name}
        </span>
        <span
          className="text-[10px] font-mono text-[#4A9EFF]"
          style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}
        >
          {skill.level}%
        </span>
      </div>
      <div className="h-[3px] bg-[#1A3A5C]/60 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: index * 0.08 + 0.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="h-full rounded-full bg-gradient-to-r from-[#2A5C8A] to-[#4A9EFF] shadow-[0_0_8px_rgba(74,158,255,0.4)]"
        />
      </div>
    </div>
  );
};

export const SkillsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  return (
    <section
      id="skills"
      className="relative w-screen bg-black text-[#C8D8E8] font-sans selection:bg-[#4A9EFF] selection:text-black pt-8 pb-24 px-6 sm:px-12 lg:px-20 overflow-hidden flex flex-col justify-center"
    >
      {/* Ambient Glows */}
      <div className="absolute top-1/3 left-1/4 w-[34rem] h-[34rem] bg-[#4A9EFF]/[0.04] rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[28rem] h-[28rem] bg-[#2A5C8A]/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">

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
            05 / SKILLS & TOOLS
          </span>
          <div className="w-20 h-[1px] bg-gradient-to-r from-[#4A9EFF]/80 via-[#2A5C8A]/40 to-transparent" />
        </motion.div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12"
        >
          <h2
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] tracking-tight uppercase leading-[0.85] select-none"
            style={{ fontFamily: "'Bebas Neue', sans-serif" }}
          >
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#FFFFFF] via-[#C8D8E8] to-[#6A9EC0] drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
              ARSENAL OF SKILLS.
            </span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-b from-[#A8D4FF] via-[#4A9EFF] to-[#1A5090] drop-shadow-[0_8px_25px_rgba(74,158,255,0.35)]">
              BUILT FOR EVERY STAGE.
            </span>
          </h2>
        </motion.div>

        {/* Skills Grid: 3 Columns */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.id}
              variants={cardVariants}
              onMouseEnter={() => setActiveCategory(category.id)}
              onMouseLeave={() => setActiveCategory(null)}
              whileHover={{ y: -5, transition: { duration: 0.25 } }}
              className="relative p-8 sm:p-9 rounded-sm border border-[#2A5C8A]/35 bg-[#060E1A]/85 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-[#4A9EFF]/70 hover:shadow-[0_16px_45px_rgba(74,158,255,0.10)] cursor-default group flex flex-col"
            >
              {/* Top Border Highlight */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#4A9EFF]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Corner Pins */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#4A9EFF]/40 group-hover:border-[#4A9EFF] transition-colors duration-300" />
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#4A9EFF]/40 group-hover:border-[#4A9EFF] transition-colors duration-300" />

              {/* Card Meta Header */}
              <div className="flex items-center justify-between mb-5">
                <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-[#4A9EFF] group-hover:text-[#6CB4FF] transition-colors"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}>
                  {category.badge}
                </span>
                <span className="text-[10px] font-mono px-2.5 py-0.5 border border-[#2A5C8A]/40 text-[#8AAEC8] bg-[#080F1E] group-hover:border-[#4A9EFF]/50 group-hover:text-white transition-all"
                  style={{ fontFamily: "'Verdana', Geneva, sans-serif" }}>
                  {category.skills.length} SKILLS
                </span>
              </div>

              {/* Title */}
              <h3
                className="text-2xl sm:text-3xl font-normal tracking-wide text-white mb-6 group-hover:text-[#A8D4FF] transition-colors leading-tight"
                style={{ fontFamily: "'Bebas Neue', sans-serif" }}
              >
                {category.title}
              </h3>

              {/* Skill Bars: pushed to fill remaining space */}
              <div className="mt-auto flex flex-col gap-4 pt-4 border-t border-[#2A5C8A]/20">
                {category.skills.map((skill, skillIdx) => (
                  <SkillBar
                    key={skill.name}
                    skill={skill}
                    index={skillIdx}
                  />
                ))}
              </div>

              {/* Hover glow animation */}
              {activeCategory === category.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#4A9EFF]/0 via-[#4A9EFF]/50 to-[#4A9EFF]/0"
                />
              )}
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default SkillsSection;