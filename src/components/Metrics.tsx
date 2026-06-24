"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const stats = [
  { value: 2, suffix: "+", label: "Years", sub: "Experience", icon: "fa-clock" },
  { value: 2000, suffix: "+", label: "Order Lines", sub: "Monthly", icon: "fa-boxes-stacked" },
  { value: 25, suffix: "%", label: "Efficiency", sub: "Improvement", icon: "fa-bolt" },
  { value: 24, suffix: "+", label: "Tasks", sub: "Maintenance", icon: "fa-wrench" },
];

function BigCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const dur = 2200, steps = 80, inc = target / steps;
          let cur = 0;
          const timer = setInterval(() => {
            cur += inc;
            if (cur >= target) { setCount(target); clearInterval(timer); }
            else setCount(Math.floor(cur));
          }, dur / steps);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

export default function Metrics() {
  return (
    <section className="relative py-28 noise dot-grid overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-10 right-20 w-64 h-64 rounded-full border border-white/[0.02]" />
      <div className="absolute bottom-10 left-10 w-40 h-40 rounded-full border border-white/[0.03]" />

      <div className="relative z-10 max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="scan-card glow-card rounded-2xl p-8 text-center group"
            >
              {/* Icon */}
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center mx-auto mb-5 group-hover:bg-white/[0.08] transition-colors">
                <i className={`fas ${s.icon} text-white/20 text-sm group-hover:text-white/40 transition-colors`} />
              </div>

              <div className="text-4xl sm:text-5xl font-black text-white tracking-tighter mb-2">
                <BigCounter target={s.value} suffix={s.suffix} />
              </div>
              <div className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em]">{s.label}</div>
              <div className="text-white/15 text-[9px] uppercase tracking-wider mt-0.5">{s.sub}</div>

              {/* Bottom accent line */}
              <motion.div
                className="h-px bg-white/10 mt-6 mx-auto"
                initial={{ width: 0 }}
                whileInView={{ width: "40%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.15 + 0.5 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
