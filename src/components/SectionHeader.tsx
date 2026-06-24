"use client";

import { motion } from "framer-motion";

interface Props {
  tag: string;
  title: string;
  watermark?: string;
}

export default function SectionHeader({ tag, title, watermark }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8 }}
      className="relative mb-20"
    >
      {watermark && (
        <span className="watermark -top-16 -left-4">{watermark}</span>
      )}
      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-px bg-white/20" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-white/25">
            {tag}
          </span>
        </div>
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.05]">
          {title}
        </h2>
      </div>
    </motion.div>
  );
}
