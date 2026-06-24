"use client";

import { motion } from "framer-motion";
import {
  Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip,
} from "chart.js";
import { Radar } from "react-chartjs-2";
import SectionHeader from "./SectionHeader";
import { radarData } from "@/data/resume";

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip);

const bentoItems = [
  { icon: "fa-chart-line", title: "Data-Driven", desc: "BI dashboards & analytics turning logistics data into strategy" },
  { icon: "fa-cogs", title: "Process Expert", desc: "ERP systems & demand forecasting for supply chain optimization" },
  { icon: "fa-ship", title: "Maritime Ops", desc: "End-to-end material flow across shipping & shore operations" },
  { icon: "fa-database", title: "Tech-Savvy", desc: "SQL, Power BI, Tableau, Oracle ERP & cloud platforms" },
];

export default function About() {
  const chartData = {
    labels: radarData.labels,
    datasets: [{
      data: radarData.values,
      backgroundColor: "rgba(255,255,255,0.03)",
      borderColor: "rgba(255,255,255,0.3)",
      borderWidth: 1.5,
      pointBackgroundColor: "#fff",
      pointBorderColor: "transparent",
      pointRadius: 3,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    scales: {
      r: {
        beginAtZero: true, max: 100,
        ticks: { display: false },
        grid: { color: "rgba(255,255,255,0.03)" },
        angleLines: { color: "rgba(255,255,255,0.03)" },
        pointLabels: { font: { size: 9, weight: 600 as const }, color: "rgba(255,255,255,0.25)" },
      },
    },
    plugins: { legend: { display: false } },
  };

  return (
    <section id="about" className="relative py-32 noise dot-grid overflow-hidden">
      {/* Floating decoration */}
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-32 right-16 w-20 h-20 rounded-full border border-white/[0.03]"
      />
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-40 left-20 w-32 h-32 rounded-full border border-dashed border-white/[0.03]"
      />
      <div className="absolute top-1/2 right-0 w-px h-48 bg-white/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <SectionHeader tag="Who I Am" title="About Me" watermark="ABOUT" />

        <div className="bento">
          {/* Radar chart card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="glow-card scan-card rounded-2xl p-8 bento-half flex flex-col items-center justify-center mb-4 md:mb-0"
          >
            <div className="flex items-center gap-2 mb-6 self-start">
              <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
              <h3 className="text-[10px] uppercase tracking-[0.25em] text-white/20 font-semibold">
                Core Strengths
              </h3>
            </div>
            <div className="chart-container">
              <Radar data={chartData} options={chartOptions} />
            </div>
          </motion.div>

          {/* 2x2 bento cards */}
          <div className="bento-half grid grid-cols-2 gap-3 mb-4 md:mb-0">
            {bentoItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                className="scan-card glow-card rounded-2xl p-5 group flex flex-col"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center mb-4 group-hover:bg-white/[0.08] transition-colors">
                  <i className={`fas ${item.icon} text-white/20 text-sm group-hover:text-white/50 transition-colors`} />
                </div>
                <h4 className="text-white font-bold text-sm mb-1.5">{item.title}</h4>
                <p className="text-white/20 text-xs leading-relaxed flex-1">{item.desc}</p>
                {/* Mini accent */}
                <div className="w-6 h-px bg-white/10 mt-4" />
              </motion.div>
            ))}
          </div>

          {/* Full-width summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="glow-card rounded-2xl p-6 bento-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/[0.04] flex items-center justify-center flex-shrink-0">
                <i className="fas fa-arrow-trend-up text-white/20" />
              </div>
              <p className="text-white/30 text-sm leading-relaxed">
                <span className="text-white font-semibold">2+ years</span> combining engineering precision with data analytics across maritime and shore-based supply chains.
              </p>
            </div>
            <a href="#experience" className="flex-shrink-0 px-6 py-2.5 rounded-full border border-white/10 text-white/30 text-[10px] uppercase tracking-widest font-bold hover:border-white/20 hover:text-white/50 transition-all">
              View Career &rarr;
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
