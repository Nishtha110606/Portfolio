"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { siteConfig } from "@/data/portfolio";
import TextReveal from "@/components/motion/TextReveal";
import Parallax from "@/components/motion/Parallax";
import TiltCard from "@/components/motion/TiltCard";
import HeroBackground from "@/components/hero/HeroBackground";
import ShimmerText from "@/components/hero/ShimmerText";
import HeroCTA from "@/components/hero/HeroCTA";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const quickStats = [
  "Refftonix · AIDL Intern",
  "National Hackathon Winner",
  "LNCT Bhopal · B.Tech '28",
];

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[var(--screen)] items-center overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24">
      <HeroBackground />

      <div className="container-site relative z-10 flex w-full flex-col items-center justify-center text-center">
        {/* Copy */}
        <div className="max-w-4xl flex flex-col items-center justify-center text-center">
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.15 }}
            className="mb-8 flex items-center justify-center gap-3 md:mb-12 mx-auto"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <p className="text-label text-accent">Available for opportunities</p>
          </motion.div>

          <h1 className="sr-only">
            {siteConfig.name} — {siteConfig.heroTitle}
          </h1>

          <div
            aria-hidden="true"
            className="text-display text-[clamp(2.75rem,8vw,5.5rem)] leading-[0.92] text-foreground mb-8 md:mb-10"
          >
            <motion.span
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.25 }}
              className="inline-block"
            >
              Nishtha
            </motion.span>
            <br />
            <motion.span
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.45 }}
              className="inline-block text-accent"
            >
              Sureka
            </motion.span>
          </div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_OUT_EXPO, delay: 0.95 }}
            className="mt-8 md:mt-12"
          >
            <p className="text-display text-[clamp(1.25rem,3.2vw,2rem)] text-foreground/90">
              {siteConfig.heroTitle}
            </p>
            <div className="mt-4 h-px w-16 bg-accent/60 md:mt-5 md:w-24 mx-auto" />
          </motion.div>

          <ShimmerText
            text={siteConfig.heroTagline}
            delay={1.15}
            className="mt-8 max-w-2xl text-lg font-medium leading-snug md:mt-12 md:text-2xl mx-auto text-center"
          />

          <motion.p
            initial={reduced ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1.35 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:mt-8 md:text-lg mx-auto text-center"
          >
            {siteConfig.brandStatement}
          </motion.p>

          <div className="mt-10 md:mt-14 w-full flex justify-center">
            <HeroCTA delay={1.55} resumeUrl={siteConfig.resumeUrl} />
          </div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO, delay: 1.85 }}
            className="mt-12 flex flex-wrap justify-center gap-3 md:mt-16"
          >
            {quickStats.map((stat) => (
              <span
                key={stat}
                className="glass-subtle rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-muted md:text-sm"
              >
                {stat}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
