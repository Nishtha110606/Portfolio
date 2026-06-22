"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";
import { staggerContainer } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Achievements() {
  const gridRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced || !gridRef.current) return;
    const cards = gridRef.current.querySelectorAll(".achievement-card");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 50, scale: 0.94 },
      {
        opacity: 1, y: 0, scale: 1,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 80%",
          once: true,
        },
      }
    );
  }, [reduced]);

  return (
    <section id="achievements" className="section-padding relative bg-background border-t border-border/60">
      {/* Background visual orb */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 h-[400px] w-[400px] rounded-full bg-accent/[0.01] blur-[100px] pointer-events-none" />

      <div className="container-site relative z-10">
        
        {/* Section Header */}
        <div className="grid-12 mb-12 md:mb-16">
          <FadeIn className="col-span-12 md:col-span-6">
            <p className="text-label mb-4 text-accent">Recognitions</p>
            <TextReveal
              text="Credentials & Wins"
              as="h2"
              className="text-display text-[clamp(2.25rem,5vw,4rem)] text-foreground"
            />
          </FadeIn>
          <FadeIn
            delay={0.15}
            className="col-span-12 mt-4 text-sm leading-relaxed text-muted md:col-span-6 md:mt-0 md:text-right md:text-base flex flex-col justify-end"
          >
            <p className="max-w-md md:ml-auto text-left md:text-right">
              Selected milestones, national validations, and industry-backed certifications earned throughout my AI engineering journey.
            </p>
          </FadeIn>
        </div>

        {/* Animated Cards Grid */}
        <div
          ref={gridRef}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {achievements.map((item, idx) => (
            <div
              key={item.title}
              className="achievement-card h-full"
            >
              <TiltCard maxTilt={4} className="h-full">
                <div className="glass-card h-full rounded-xl p-6 md:p-8 border border-border flex flex-col justify-between relative overflow-hidden group transition-all duration-500">
                  
                  {/* Accent corner line glow */}
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent/0 via-accent/30 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div>
                    {/* Glowing Trophy Badge Icon */}
                    <div className="mb-6 relative h-12 w-12 rounded-lg bg-accent/[0.04] border border-accent/15 flex items-center justify-center shadow-[0_0_15px_rgba(196,181,253,0.06)] group-hover:border-accent/40 group-hover:bg-accent/[0.08] transition-colors duration-500">
                      <span className="text-xl filter drop-shadow-[0_2px_4px_rgba(196,181,253,0.3)] transition-transform duration-500 group-hover:scale-110">
                        🏆
                      </span>
                    </div>

                    {/* Achievement Details */}
                    <span className="text-[10px] font-mono text-accent uppercase tracking-widest block mb-2 font-semibold">
                      {item.context}
                    </span>

                    <h3 className="font-display text-lg md:text-xl font-bold text-foreground leading-snug group-hover:text-accent transition-colors duration-300">
                      {item.title}
                    </h3>
                  </div>

                  {/* Card Bottom Description */}
                  <div className="mt-8 pt-4 border-t border-border/30 flex items-center justify-between text-xs text-muted/70 font-mono">
                    <span>{item.detail}</span>
                    <span className="text-accent opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      ✔ Verified
                    </span>
                  </div>

                </div>
              </TiltCard>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
