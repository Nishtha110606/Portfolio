"use client";

import { motion } from "framer-motion";
import { education } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import { EASE_OUT_EXPO } from "@/lib/motion";

const timelineData = [
  {
    id: "edu",
    side: "left",
    nodeType: "circle",
    year: "2024 — 2028",
    title: "B.Tech, CSE-AIML",
    subtitle: "LNCT Group of Colleges · Bhopal",
    bullets: [
      "Focus: Machine Learning, Data Science, Data Structures & Algorithms.",
    ]
  },
  {
    id: "intern",
    side: "right",
    nodeType: "circle",
    year: "2026",
    title: "AI & Deep Learning Intern",
    subtitle: "Refftonix · Hybrid",
    bullets: [
      "Designed and deployed end-to-end ML/DL models within a cross-functional team.",
      "Full model lifecycle: preprocessing, training, hyperparameter tuning, deployment.",
      "Translated business requirements into production-ready AI prototypes."
    ]
  },
  {
    id: "hackathon",
    side: "left",
    nodeType: "diamond",
    year: "2026",
    title: "National Hackathon — Winner",
    subtitle: "Best Implementation Award · AR Gifting Platform",
    bullets: [
      "Built an AR-based smart gifting platform with voice chatbot and ML recommendations.",
      "Awarded Best Implementation Award at national level."
    ]
  }
];

export default function Experience() {
  return (
    <section id="resume" className="section-padding relative bg-background border-t border-border/40">
      <div className="container-site max-w-5xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16 md:mb-24 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent mb-4">
            Experience & Education
          </p>
          <TextReveal
            text="My Timeline"
            as="h2"
            className="text-display text-[clamp(2.5rem,6vw,4.5rem)] text-foreground text-center"
          />
        </div>

        {/* Timeline container */}
        <div className="relative w-full mt-12 md:mt-20">
          
          {/* Centered vertical line */}
          <div className="absolute left-[20px] md:left-1/2 top-0 bottom-0 w-px bg-border/40 -translate-x-1/2" />
          
          {/* Glowing active path overlay */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            className="absolute left-[20px] md:left-1/2 top-0 w-px bg-accent -translate-x-1/2 origin-top shadow-[0_0_8px_rgba(196,181,253,0.7)]"
          />

          <div className="flex flex-col gap-12 md:gap-16 w-full">
            {timelineData.map((item, idx) => {
              const isLeft = item.side === "left";
              
              return (
                <div key={item.id} className="relative w-full flex flex-col md:flex-row items-stretch">
                  
                  {/* Left Column (Desktop) */}
                  <div className="w-full md:w-1/2 flex md:justify-end pr-4 md:pr-14 pl-10 md:pl-0">
                    {isLeft ? (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                        className="text-left md:text-right flex flex-col items-start md:items-end w-full"
                      >
                        <span className="text-xs font-mono font-bold text-accent mb-2 block tabular-nums">
                          {item.year}
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs md:text-sm text-accent/80 font-medium mt-1">
                          {item.subtitle}
                        </p>
                        <div className="mt-4 flex flex-col gap-2.5 max-w-md w-full items-start md:items-end">
                          {item.bullets.map((bullet, bIdx) => (
                            <p key={bIdx} className="text-xs md:text-sm leading-relaxed text-muted/70 flex gap-2 md:justify-end w-full">
                              <span className="md:hidden text-accent shrink-0">—</span>
                              <span className="text-left md:text-right">{bullet}</span>
                              <span className="hidden md:inline text-accent shrink-0">—</span>
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                  {/* Node Icon on Center Line */}
                  <div className="absolute left-[10px] md:left-1/2 top-1.5 -translate-x-1/2 z-10 flex items-center justify-center">
                    {item.nodeType === "diamond" ? (
                      <motion.div
                        initial={{ scale: 0, rotate: 45 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="h-4.5 w-4.5 bg-accent border border-accent rotate-45 flex items-center justify-center shadow-[0_0_12px_rgba(196,181,253,0.9)]"
                      >
                        <div className="h-1.5 w-1.5 bg-[#030303]" />
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                        className="h-4 w-4 rounded-full bg-[#030303] border-2 border-accent flex items-center justify-center shadow-[0_0_8px_rgba(196,181,253,0.55)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      </motion.div>
                    )}
                  </div>

                  {/* Right Column (Desktop) */}
                  <div className="w-full md:w-1/2 flex justify-start pl-10 md:pl-14">
                    {!isLeft ? (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-60px" }}
                        transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                        className="text-left flex flex-col items-start w-full"
                      >
                        <span className="text-xs font-mono font-bold text-accent mb-2 block tabular-nums">
                          {item.year}
                        </span>
                        <h3 className="text-xl md:text-2xl font-bold text-foreground leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs md:text-sm text-accent/80 font-medium mt-1">
                          {item.subtitle}
                        </p>
                        <div className="mt-4 flex flex-col gap-2.5 max-w-md w-full items-start">
                          {item.bullets.map((bullet, bIdx) => (
                            <p key={bIdx} className="text-xs md:text-sm leading-relaxed text-muted/70 flex gap-2 w-full">
                              <span className="text-accent shrink-0">—</span>
                              <span className="text-left">{bullet}</span>
                            </p>
                          ))}
                        </div>
                      </motion.div>
                    ) : (
                      <div className="hidden md:block w-full" />
                    )}
                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
