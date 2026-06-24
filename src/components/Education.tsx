"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { education } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="relative py-32 noise dot-grid overflow-hidden">
      {/* Decorations */}
      <motion.div
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-24 right-24 w-24 h-24 rounded-full border border-white/[0.03]"
      />
      <div className="absolute left-0 bottom-1/3 w-px h-40 bg-white/[0.03]" />
      <div className="absolute right-1/2 top-12 w-2 h-2 rounded-full bg-white/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionHeader tag="Education" title="Academic Background" watermark="EDU" />

        <div className="grid md:grid-cols-2 gap-4">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="scan-card glow-card rounded-2xl p-8 group relative overflow-hidden"
            >
              {/* Background number */}
              <span className="absolute -right-6 -top-8 text-[160px] font-black text-white/[0.015] leading-none select-none pointer-events-none">
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] flex items-center justify-center group-hover:bg-white/[0.08] transition-colors">
                    <i className={`fas fa-${edu.icon} text-white/40 text-xl`} />
                  </div>
                  <span className="text-white/10 text-xs font-mono tracking-widest">{edu.year}</span>
                </div>

                <h3 className="text-white font-bold text-xl tracking-tight mb-2">{edu.degree}</h3>
                <p className="text-white/35 text-sm font-medium mb-1">{edu.school}</p>
                {edu.location && (
                  <p className="text-white/15 text-xs flex items-center gap-1.5">
                    <i className="fas fa-map-marker-alt text-[9px]" /> {edu.location}
                  </p>
                )}

                {edu.certificate && (
                  <div className="mt-6 pt-5 border-t border-white/[0.04]">
                    <div className="flex items-start gap-2.5">
                      <div className="w-6 h-6 rounded-md bg-white/[0.04] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="fas fa-certificate text-white/15 text-[9px]" />
                      </div>
                      <span className="text-white/20 text-xs leading-relaxed">{edu.certificate}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
