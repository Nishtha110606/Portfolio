"use client";

import { motion } from "framer-motion";
import Magnetic from "@/components/motion/Magnetic";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type HeroCTAProps = {
  delay?: number;
  resumeUrl: string;
};

export default function HeroCTA({ delay = 1.6, resumeUrl }: HeroCTAProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay }}
      className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 md:mt-10"
    >
      <Magnetic strength={0.2}>
        <a
          href="#projects"
          className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full bg-accent px-9 py-4.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
        >
          <span className="relative z-10">View Projects</span>
          <span className="relative z-10 transition-transform group-hover:translate-x-0.5">
            →
          </span>
          <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
        </a>
      </Magnetic>

      <Magnetic strength={0.15}>
        <a
          href={resumeUrl}
          download
          className="glass inline-flex items-center justify-center gap-2 rounded-full px-9 py-4 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent"
        >
          Download Resume
          <span className="text-muted">↓</span>
        </a>
      </Magnetic>
    </motion.div>
  );
}
