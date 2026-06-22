"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skills } from "@/data/portfolio";
import Magnetic from "@/components/motion/Magnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skills[1].category); // AI / ML by default
  const activeGroup = skills.find((g) => g.category === activeCategory) || skills[0];
  const sectionRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  /* GSAP entrance for the tabs strip */
  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        tabsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: tabsRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative bg-background py-20 md:py-28 lg:py-36 overflow-hidden"
    >
      {/* Atmospheric orb */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-accent/[0.04] blur-[160px]" />
      </div>

      <div className="container-site relative z-10 max-w-3xl mx-auto">

        {/* ── Tabs Navigation (Header) ─────────────────────────────── */}
        <div
          ref={tabsRef}
          className="flex flex-wrap justify-center gap-3 mb-12 pb-8 border-b border-border/25 w-full"
        >
          {skills.map((group) => {
            const isActive = group.category === activeCategory;
            return (
              <Magnetic key={group.category} strength={0.15}>
                <button
                  onClick={() => setActiveCategory(group.category)}
                  className={`relative px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.18em] rounded-full transition-all duration-300 border ${
                    isActive
                      ? "border-accent bg-accent text-background"
                      : "border-border/60 bg-surface/30 hover:border-accent/30 text-muted hover:text-foreground"
                  }`}
                >
                  <span className="relative z-10 transition-colors duration-300">
                    {group.category}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="skillTab"
                      className="absolute inset-0 bg-accent rounded-full border border-accent"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              </Magnetic>
            );
          })}
        </div>

        {/* ── Category Heading ──────────────────────────────────── */}
        <div className="mb-12 flex flex-col items-start">
          <motion.h2
            key={activeCategory}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-display text-[clamp(1.8rem,7vw,4.5rem)] leading-none text-foreground uppercase"
          >
            {activeCategory}
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="h-[3px] w-14 bg-accent mt-4 origin-left"
          />
        </div>

        {/* ── Numbered Skills List ────────────────────────────────── */}
        <div className="flex flex-col border-t border-border/40 mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="divide-y divide-border/20"
            >
              {activeGroup.items.map((skill, idx) => (
                <div key={skill.name} className="py-5 md:py-7 flex gap-5 md:gap-8 items-start">
                  <span className="text-xs md:text-sm font-mono font-bold text-accent pt-1.5 tabular-nums select-none opacity-80">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-foreground tracking-tight mb-2 flex items-center gap-3">
                      {skill.name}
                      {skill.highlight && (
                        <span className="text-[9px] font-mono font-bold tracking-widest text-accent bg-accent/10 border border-accent/20 rounded px-2 py-0.5 uppercase">
                          Core
                        </span>
                      )}
                    </h3>
                    <p className="text-sm md:text-base text-muted/75 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
