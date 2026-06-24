"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { personal } from "@/data/resume";

function NetworkViz() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let animId: number;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth * 2;
      canvas.height = canvas.offsetHeight * 2;
      ctx.scale(2, 2);
    };
    resize();
    window.addEventListener("resize", resize);

    const w = () => canvas.width / 2;
    const h = () => canvas.height / 2;

    const nodes: { x: number; y: number; baseX: number; baseY: number; r: number; speed: number; phase: number }[] = [];
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * 800 - 100;
      const y = Math.random() * 800 - 100;
      nodes.push({
        x, y, baseX: x, baseY: y,
        r: Math.random() * 2.5 + 1,
        speed: Math.random() * 0.01 + 0.005,
        phase: Math.random() * Math.PI * 2,
      });
    }

    const orbits = [
      { cx: 0, cy: 0, rx: 180, ry: 180, count: 8, speed: 0.003 },
      { cx: 0, cy: 0, rx: 280, ry: 280, count: 12, speed: -0.002 },
      { cx: 0, cy: 0, rx: 360, ry: 360, count: 16, speed: 0.001 },
    ];

    const draw = () => {
      time++;
      const cw = w();
      const ch = h();
      const centerX = cw / 2;
      const centerY = ch / 2;

      ctx.clearRect(0, 0, cw, ch);

      orbits.forEach((orbit) => {
        ctx.beginPath();
        ctx.ellipse(centerX + orbit.cx, centerY + orbit.cy, orbit.rx, orbit.ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(255,255,255,0.03)";
        ctx.lineWidth = 0.5;
        ctx.stroke();

        for (let i = 0; i < orbit.count; i++) {
          const angle = (Math.PI * 2 * i) / orbit.count + time * orbit.speed;
          const x = centerX + orbit.cx + Math.cos(angle) * orbit.rx;
          const y = centerY + orbit.cy + Math.sin(angle) * orbit.ry;

          ctx.beginPath();
          ctx.arc(x, y, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.sin(time * 0.02 + i) * 0.1})`;
          ctx.fill();

          if (i > 0) {
            const prevAngle = (Math.PI * 2 * (i - 1)) / orbit.count + time * orbit.speed;
            const px = centerX + orbit.cx + Math.cos(prevAngle) * orbit.rx;
            const py = centerY + orbit.cy + Math.sin(prevAngle) * orbit.ry;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(x, y);
            ctx.strokeStyle = "rgba(255,255,255,0.03)";
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      ctx.beginPath();
      ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.3)";
      ctx.fill();
      ctx.beginPath();
      ctx.arc(centerX, centerY, 8, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(255,255,255,0.08)";
      ctx.lineWidth = 1;
      ctx.stroke();

      nodes.forEach((n) => {
        n.x = n.baseX + Math.sin(time * n.speed + n.phase) * 20;
        n.y = n.baseY + Math.cos(time * n.speed + n.phase) * 20;
        const sx = n.x + centerX - 300;
        const sy = n.y + centerY - 300;

        ctx.beginPath();
        ctx.arc(sx, sy, n.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.08)";
        ctx.fill();
      });

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const ax = a.x + centerX - 300, ay = a.y + centerY - 300;
          const bx = b.x + centerX - 300, by = b.y + centerY - 300;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.strokeStyle = `rgba(255,255,255,${0.03 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />;
}

export default function Hero() {
  const [text, setText] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const words = personal.typingWords;
    const current = words[wordIdx];
    const speed = isDeleting ? 30 : 60;
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(current.slice(0, text.length + 1));
        if (text.length + 1 === current.length) setTimeout(() => setIsDeleting(true), 2000);
      } else {
        setText(current.slice(0, text.length - 1));
        if (text.length === 0) { setIsDeleting(false); setWordIdx((p) => (p + 1) % words.length); }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIdx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden noise">
      <NetworkViz />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left - Text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-white/10 bg-white/[0.03] mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-white/40 text-[10px] uppercase tracking-[0.25em] font-semibold">
              Open to Work
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-[0.85] mb-6"
          >
            Gatishil
            <br />
            <span className="text-white/15">Rai</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mb-4 h-7"
          >
            <span className="text-white/30 font-mono text-sm">{text}</span>
            <span className="cursor-blink text-white/50">_</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="text-white/20 text-sm leading-relaxed max-w-md mb-10"
          >
            Supply Chain Analyst & Marine Operations Engineer turning complex logistics data into actionable intelligence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.8 }}
            className="flex items-center gap-4"
          >
            <a
              href="#contact"
              className="group px-8 py-3.5 bg-white text-[#060f1e] font-bold text-[11px] uppercase tracking-[0.15em] rounded-full hover:shadow-[0_0_50px_rgba(255,255,255,0.12)] transition-all duration-500"
            >
              Get in Touch <span className="inline-block ml-1 group-hover:translate-x-1 transition-transform">&rarr;</span>
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-300">
              <i className="fab fa-linkedin text-sm" />
            </a>
            <a href={`mailto:${personal.email}`} className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-white/30 hover:text-white hover:border-white/30 transition-all duration-300">
              <i className="fas fa-envelope text-sm" />
            </a>
          </motion.div>
        </div>

        {/* Right - Stats overlay on viz */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="hidden lg:flex flex-col items-end gap-6"
        >
          {[
            { num: "2+", label: "Years Experience" },
            { num: "2K+", label: "Order Lines / Month" },
            { num: "25%", label: "Efficiency Gain" },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5 + i * 0.2 }}
              className="glass rounded-xl px-6 py-4 text-right"
            >
              <div className="text-3xl font-black text-white tracking-tight">{s.num}</div>
              <div className="text-[10px] text-white/25 uppercase tracking-widest font-medium">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-9 border border-white/15 rounded-full flex items-start justify-center pt-2">
          <div className="scroll-dot w-1 h-1 bg-white/30 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
