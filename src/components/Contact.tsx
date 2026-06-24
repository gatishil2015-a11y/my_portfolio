"use client";

import { motion } from "framer-motion";
import { personal } from "@/data/resume";

const contacts = [
  { icon: "fa-envelope", label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: "fa-phone", label: "Phone", value: personal.phone, href: `tel:+19294278810` },
  { icon: "fa-linkedin", brand: true, label: "LinkedIn", value: "Gatishil Rai", href: personal.linkedin, external: true },
  { icon: "fa-location-dot", label: "Location", value: personal.location },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 noise dot-grid overflow-hidden">
      {/* Decorations */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/[0.02]"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full border border-dashed border-white/[0.02]"
      />
      <div className="absolute left-0 top-1/3 w-px h-40 bg-white/[0.03]" />
      <div className="absolute right-0 bottom-1/4 w-px h-32 bg-white/[0.03]" />

      <div className="relative z-10 max-w-5xl mx-auto px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-px bg-white/20" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/20 font-semibold">
              Connect
            </span>
            <div className="w-8 h-px bg-white/20" />
          </div>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white tracking-tighter mt-4 mb-4 leading-[0.9]">
            Let&apos;s Work
            <br />
            <span className="text-white/15">Together</span>
          </h2>
          <p className="text-white/20 text-sm max-w-md mx-auto mb-16">
            Open to supply chain analyst roles, data analytics positions, and operations consulting opportunities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {contacts.map((c, i) => {
            const Tag = c.href ? "a" : "div";
            const prefix = c.brand ? "fab" : "fas";
            return (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                <Tag
                  {...(c.href ? { href: c.href, ...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {}) } : {})}
                  className="scan-card glow-card rounded-2xl p-6 flex flex-col items-center group cursor-pointer block"
                >
                  <div className="w-12 h-12 rounded-full bg-white/[0.04] flex items-center justify-center mb-4 group-hover:bg-white/[0.1] group-hover:scale-110 transition-all duration-300">
                    <i className={`${prefix} ${c.icon} text-white/25 text-lg group-hover:text-white/60 transition-colors`} />
                  </div>
                  <span className="text-white/15 text-[9px] uppercase tracking-[0.2em] font-semibold mb-1">{c.label}</span>
                  <span className="text-white/60 text-xs font-semibold">{c.value}</span>
                </Tag>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
