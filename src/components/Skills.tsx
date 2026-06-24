"use client";

import { motion } from "framer-motion";
import {
  Chart as ChartJS, ArcElement, Tooltip,
} from "chart.js";
import { Doughnut } from "react-chartjs-2";
import SectionHeader from "./SectionHeader";
import { skillCategories, toolProficiency } from "@/data/resume";

ChartJS.register(ArcElement, Tooltip);

const iconMap: Record<string, string> = {
  "chart-bar": "fa-chart-bar", database: "fa-database", cloud: "fa-cloud",
  sitemap: "fa-sitemap", truck: "fa-truck", "gauge-high": "fa-gauge-high",
};

export default function Skills() {
  const doughnutData = {
    labels: toolProficiency.map((t) => t.name),
    datasets: [{
      data: toolProficiency.map((t) => t.level),
      backgroundColor: [
        "rgba(255,255,255,0.7)", "rgba(255,255,255,0.55)", "rgba(255,255,255,0.4)",
        "rgba(255,255,255,0.28)", "rgba(255,255,255,0.16)", "rgba(255,255,255,0.08)",
      ],
      borderColor: "transparent",
      borderRadius: 6,
      spacing: 4,
    }],
  };

  const doughnutOptions = {
    responsive: true, maintainAspectRatio: true, cutout: "75%",
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: { color: "rgba(255,255,255,0.25)", font: { size: 9, weight: 500 as const }, padding: 12, usePointStyle: true, pointStyle: "rectRounded" as const },
      },
    },
  };

  return (
    <section id="skills" className="relative py-32 noise dot-grid overflow-hidden">
      {/* Decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
        className="absolute -right-20 top-40 w-60 h-60 rounded-full border border-dashed border-white/[0.02]"
      />
      <div className="absolute left-0 top-1/3 w-px h-32 bg-white/[0.04]" />
      <div className="absolute right-1/4 bottom-20 w-3 h-3 rounded-full bg-white/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionHeader tag="Expertise" title="Technical Skills" watermark="SKILLS" />

        <div className="bento">
          {/* Skill bars - wide */}
          <div className="bento-wide space-y-3 mb-4 md:mb-0">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className="scan-card glow-card rounded-xl p-5 group"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center group-hover:bg-white/[0.08] transition-colors">
                      <i className={`fas ${iconMap[cat.icon]} text-white/20 text-xs group-hover:text-white/40 transition-colors`} />
                    </div>
                    <h3 className="text-white font-bold text-sm">{cat.title}</h3>
                  </div>
                  <span className="text-white/40 font-black text-lg tabular-nums">{cat.proficiency}%</span>
                </div>

                <div className="w-full h-1.5 bg-white/[0.04] rounded-full overflow-hidden mb-3">
                  <motion.div
                    className="h-full bg-white/25 rounded-full"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${cat.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.1, ease: "easeOut" }}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {cat.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 text-[8px] uppercase tracking-widest font-semibold text-white/15 bg-white/[0.02] rounded border border-white/[0.04] hover:border-white/[0.08] hover:text-white/25 transition-all cursor-default">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Doughnut */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glow-card scan-card rounded-2xl p-6 bento-narrow flex flex-col"
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <h4 className="text-white/20 text-[10px] uppercase tracking-[0.2em] font-semibold">
                Tool Distribution
              </h4>
            </div>
            <div className="chart-container flex-1 flex items-center">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
