"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { experience } from "@/data/resume";

function ExperienceCard({ item, index }: { item: (typeof experience)[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="scan-card glow-card rounded-2xl p-7 w-[85vw] sm:w-[420px] flex-shrink-0 group snap-start"
    >
      {/* Number + Company */}
      <div className="flex items-start justify-between mb-6">
        <span className="text-7xl font-black text-white/[0.03] leading-none select-none">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div className="text-right">
          <div className="text-white/50 text-xs font-bold">{item.company}</div>
          <div className="text-white/15 text-[10px] font-mono">{item.period}</div>
        </div>
      </div>

      <h3 className="text-white font-bold text-xl tracking-tight mb-1">{item.role}</h3>
      <p className="text-white/25 text-xs mb-6">{item.subtitle}</p>

      <div className="space-y-2.5 mb-6">
        {item.achievements.map((a, j) => (
          <div key={j} className="flex items-start gap-3 p-2.5 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
            <div className="w-6 h-6 rounded-md bg-white/[0.04] flex items-center justify-center flex-shrink-0 mt-0.5">
              <i className={`fas fa-${a.icon} text-white/20 text-[9px]`} />
            </div>
            <span className="text-white/35 text-sm leading-relaxed">{a.text}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.04]">
        {item.tools.map((t) => (
          <span key={t} className="px-2.5 py-1 text-[8px] uppercase tracking-widest font-bold text-white/15 border border-white/[0.06] rounded-full hover:border-white/[0.1] transition-colors">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  return (
    <section id="experience" className="relative py-32 noise dot-grid overflow-hidden" ref={containerRef}>
      {/* Decorations */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 -left-10 w-40 h-40 rounded-full border border-dashed border-white/[0.02]"
      />
      <div className="absolute right-0 top-1/2 w-px h-64 bg-white/[0.03]" />
      <div className="absolute left-1/3 bottom-16 w-2 h-2 rounded-full bg-white/[0.04]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 mb-12">
        <SectionHeader tag="Career" title="Work Experience" watermark="EXP" />
      </div>

      {/* Horizontal scroll */}
      <div className="relative z-10 px-8">
        <motion.div style={{ x }} className="h-scroll">
          {experience.map((item, i) => (
            <ExperienceCard key={i} item={item} index={i} />
          ))}
          {/* End card */}
          <div className="scan-card glow-card w-[85vw] sm:w-[320px] flex-shrink-0 rounded-2xl p-7 flex flex-col items-center justify-center text-center snap-start">
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center mb-5"
            >
              <i className="fas fa-arrow-right text-white/20" />
            </motion.div>
            <h3 className="text-white/30 font-bold text-lg mb-2">What&apos;s Next?</h3>
            <p className="text-white/15 text-xs mb-4">Looking for my next challenge in supply chain analytics.</p>
            <a href="#contact" className="px-6 py-2 rounded-full border border-white/10 text-white/25 text-[10px] uppercase tracking-widest font-bold hover:border-white/20 hover:text-white/40 transition-all">
              Let&apos;s Talk
            </a>
          </div>
        </motion.div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 mt-8 flex items-center gap-3 text-white/10 text-[10px] uppercase tracking-widest">
        <div className="w-8 h-px bg-white/10" />
        <span>Scroll to explore</span>
        <i className="fas fa-arrow-right text-[8px]" />
      </div>
    </section>
  );
}
