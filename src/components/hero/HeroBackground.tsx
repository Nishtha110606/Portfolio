"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const nodes = [
  { x: "8%", y: "18%", delay: 0 },
  { x: "92%", y: "22%", delay: 0.4 },
  { x: "15%", y: "72%", delay: 0.8 },
  { x: "85%", y: "68%", delay: 1.2 },
  { x: "48%", y: "12%", delay: 0.6 },
  { x: "72%", y: "85%", delay: 1.0 },
];

const symbols = ["⟨⟩", "∑", "ƒ", "λ", "∇", "⊕", "◈", "⬡"];

export default function HeroBackground() {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="hero-grid absolute inset-0 opacity-30" />
      </div>
    );
  }

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Cinematic dark base — top-center spotlight like reference image */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 55% at 72% 40%, rgba(160,130,240,0.14) 0%, transparent 65%)",
        }}
      />
      {/* Deep bottom darkness */}
      <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />

      <div className="hero-grid absolute inset-0" />

      {/* Main purple orb — right side atmospheric */}
      <motion.div
        className="gradient-orb absolute -right-32 top-1/4 h-[560px] w-[560px]"
        style={{ background: "rgba(160, 130, 240, 0.1)" }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Deep violet bottom-left */}
      <motion.div
        className="gradient-orb absolute -left-40 bottom-1/4 h-[420px] w-[420px]"
        style={{ background: "rgba(100, 70, 200, 0.07)" }}
        animate={{ x: [0, -25, 0], y: [0, 15, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      {/* Subtle center ethereal glow */}
      <motion.div
        className="gradient-orb absolute left-1/2 top-0 h-[300px] w-[300px] -translate-x-1/2"
        style={{ background: "rgba(180, 160, 250, 0.06)" }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <svg className="absolute inset-0 h-full w-full opacity-[0.06]">
        <defs>
          <pattern id="hero-dots" width="32" height="32" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="0.8" fill="currentColor" className="text-accent" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-dots)" />
      </svg>

      {nodes.map((node, i) => (
        <motion.div
          key={`node-${i}`}
          className="absolute"
          style={{ left: node.x, top: node.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 + node.delay, duration: 0.8 }}
        >
          <motion.div
            className="relative h-2 w-2 rounded-full bg-accent/60"
            animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, delay: node.delay }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/20"
            animate={{ scale: [1, 2.2, 1], opacity: [0.4, 0, 0.4] }}
            transition={{ duration: 3, repeat: Infinity, delay: node.delay }}
          />
        </motion.div>
      ))}

      {symbols.map((symbol, i) => (
        <motion.span
          key={symbol}
          className="absolute font-mono text-[10px] text-accent/20 md:text-xs"
          style={{
            left: `${10 + (i * 11) % 80}%`,
            top: `${15 + (i * 13) % 70}%`,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.1, 0.28, 0.1],
            rotate: [0, i % 2 === 0 ? 8 : -8, 0],
          }}
          transition={{
            duration: 5 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        >
          {symbol}
        </motion.span>
      ))}

      <svg className="absolute inset-0 h-full w-full opacity-[0.05]">
        {nodes.slice(0, 4).map((a, i) => {
          const b = nodes[(i + 1) % 4];
          return (
            <motion.line
              key={`line-${i}`}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-accent"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: 1 + i * 0.2, duration: 1.5 }}
            />
          );
        })}
      </svg>
    </div>
  );
}
