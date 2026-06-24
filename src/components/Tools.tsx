"use client";

import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { tools } from "@/data/resume";

const brandIcons = new Set(["aws", "microsoft", "google", "python"]);

export default function Tools() {
  return (
    <section className="relative py-32 noise dot-grid overflow-hidden">
      {/* Decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute top-20 left-1/4 w-48 h-48 rounded-full border border-dashed border-white/[0.02]"
      />
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-32 right-16 w-16 h-16 rounded-full border border-white/[0.03]"
      />
      <div className="absolute right-0 top-1/2 w-px h-48 bg-white/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionHeader tag="Arsenal" title="Tools & Technologies" watermark="TOOLS" />

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {tools.map((tool, i) => {
            const prefix = brandIcons.has(tool.icon) ? "fab" : "fas";
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                whileHover={{ y: -8, scale: 1.03, transition: { duration: 0.2 } }}
                className="scan-card glow-card rounded-2xl p-5 flex flex-col items-center gap-3 group cursor-default"
              >
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center group-hover:bg-white/[0.1] transition-all duration-300">
                  <i className={`${prefix} fa-${tool.icon} text-white/30 text-lg group-hover:text-white/70 transition-colors`} />
                </div>
                <span className="text-white/50 text-[11px] font-bold text-center">{tool.name}</span>
                <div className="w-full h-0.5 rounded-full bg-white/[0.04] overflow-hidden">
                  <motion.div
                    className="h-full bg-white/20 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: tool.level === "expert" ? "100%" : tool.level === "advanced" ? "75%" : "50%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.05 }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
