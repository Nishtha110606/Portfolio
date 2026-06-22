"use client";

import { useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import { projects } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";
import Magnetic from "@/components/motion/Magnetic";
import { EASE_OUT_EXPO } from "@/lib/motion";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null); // Details hidden by default until clicked
  const [activeHoveredId, setActiveHoveredId] = useState<string | null>(null);

  // Framer Motion values for smooth cursor tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics config for organic lag-behind effect
  const springConfig = { stiffness: 180, damping: 20, mass: 0.35 };
  const cursorX = useSpring(mouseX, springConfig);
  const cursorY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    // Offset coordinates to position the floating card near the cursor
    mouseX.set(e.clientX - 150); // half card width (300px / 2)
    mouseY.set(e.clientY - 95);  // half card height (190px / 2)
  };

  const handleSelectProject = (id: string) => {
    setSelectedProject(selectedProject === id ? null : id);
  };

  // Active selected project object
  const activeProject = projects.find((p) => p.id === selectedProject);
  // Hovered project name for floating card
  const hoveredProject = projects.find((p) => p.id === activeHoveredId);

  return (
    <section
      id="projects"
      onMouseMove={handleMouseMove}
      className="section-padding relative bg-background border-t border-border/60"
    >
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-accent/[0.015] blur-[120px] pointer-events-none" />

      {/* Floating cursor preview — abstract glowing orb, no browser box */}
      <motion.div
        style={{ left: cursorX, top: cursorY }}
        className="fixed pointer-events-none z-40 hidden lg:block"
        animate={{
          scale: activeHoveredId ? 1 : 0,
          opacity: activeHoveredId ? 1 : 0,
        }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
      >
        {/* Outer pulsing ring */}
        <motion.div
          animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.15, 0.5] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -inset-6 rounded-full border border-accent/20"
          style={{ x: "-50%", y: "-50%", left: "50%", top: "50%" }}
        />
        {/* Core glow blob */}
        <div
          className="w-[90px] h-[90px] rounded-full -translate-x-1/2 -translate-y-1/2"
          style={{
            background: "radial-gradient(circle, rgba(196,181,253,0.55) 0%, rgba(168,130,240,0.2) 45%, transparent 75%)",
            filter: "blur(8px)",
          }}
        />
        {/* Label chip */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap">
          <span className="text-[9px] font-mono font-bold uppercase tracking-[0.2em] text-accent/80">
            {hoveredProject?.title}
          </span>
        </div>
      </motion.div>

      <div className="container-site relative z-10">
        
        {/* Header Title */}
        <div className="grid-12 mb-12 items-end md:mb-20">
          <FadeIn className="col-span-12 md:col-span-8">
            <p className="text-label mb-4 text-accent">Selected Work</p>
            <TextReveal
              text="Projects & AI Pipelines"
              as="h2"
              className="text-display text-[clamp(2.5rem,6vw,4.5rem)] text-foreground"
            />
          </FadeIn>
        </div>

        {/* 3-Column Horizontal Project Boxes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-12">
          {projects.map((project, index) => {
            const isSelected = selectedProject === project.id;
            
            return (
              <FadeIn key={project.id} delay={0.08 * index}>
                <TiltCard maxTilt={3} className="h-full">
                  <button
                    onClick={() => handleSelectProject(project.id)}
                    onMouseEnter={() => setActiveHoveredId(project.id)}
                    onMouseLeave={() => setActiveHoveredId(null)}
                    className={`glass-card text-left w-full h-full rounded-xl p-6 md:p-8 flex flex-col justify-between border transition-all duration-500 cursor-pointer ${
                      isSelected
                        ? "border-accent bg-accent/[0.015] shadow-lg shadow-accent/5"
                        : "border-border/60 hover:border-border-light hover:bg-surface/10"
                    }`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <span className="text-xs font-mono text-muted/40 tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-xs font-mono text-muted/50 font-semibold">{project.year}</span>
                      </div>
                      
                      <span className="text-[9px] font-mono text-accent uppercase tracking-widest block mb-1">
                        {project.category.split("·")[0]}
                      </span>
                      
                      <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4 transition-colors">
                        {project.title}
                      </h3>
                      
                      <p className="text-xs md:text-sm text-muted leading-relaxed mb-6">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-auto pt-4 border-t border-border/30 flex justify-between items-center w-full">
                      <span className={`text-[10px] uppercase tracking-widest font-semibold transition-colors duration-300 ${
                        isSelected ? "text-accent" : "text-muted hover:text-foreground"
                      }`}>
                        {isSelected ? "Active Case Study" : "View Details"}
                      </span>
                      <span className={`text-xl transition-transform duration-500 text-muted/60 ${
                        isSelected ? "rotate-45 text-accent" : ""
                      }`}>
                        +
                      </span>
                    </div>
                  </button>
                </TiltCard>
              </FadeIn>
            );
          })}
        </div>

        {/* Full-Width Expandable Detailed Case Study Panel */}
        <AnimatePresence mode="wait">
          {selectedProject && activeProject && (
            <motion.div
              key={selectedProject}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
              className="overflow-hidden border-t border-border/60 mt-10 md:mt-24 pt-10 md:pt-24"
            >
              {/* Row 1: Large Overview Text & Simulated Browser Visual Mockup */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-center">
                <div className="lg:col-span-7">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-3 block">
                    Overview
                  </span>
                  <p className="text-xl md:text-2xl font-light text-foreground/90 leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>
                
                {/* Aivora: Abstract neural-graph SVG animation — NO browser box */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden flex items-center justify-center">
                    {/* Ambient glow */}
                    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 80% 70% at 50% 50%, rgba(196,181,253,0.08) 0%, transparent 70%)" }} />

                    {activeProject.title === "Aivora" && (
                      <svg viewBox="0 0 320 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        {/* Ambient glow */}
                        <circle cx="160" cy="100" r="70" fill="rgba(196,181,253,0.06)" filter="url(#glow)" />
                        
                        {/* AR Scanning corners */}
                        <path d="M 70 50 L 70 30 L 90 30" stroke="rgba(196,181,253,0.4)" strokeWidth="1.5" fill="none" />
                        <path d="M 250 50 L 250 30 L 230 30" stroke="rgba(196,181,253,0.4)" strokeWidth="1.5" fill="none" />
                        <path d="M 70 140 L 70 160 L 90 160" stroke="rgba(196,181,253,0.4)" strokeWidth="1.5" fill="none" />
                        <path d="M 250 140 L 250 160 L 230 160" stroke="rgba(196,181,253,0.4)" strokeWidth="1.5" fill="none" />
                        
                        {/* Gift Box (Isometric Cube Wireframe) */}
                        {/* Top Face */}
                        <motion.polygon points="160,55 210,80 160,105 110,80" 
                          fill="rgba(196,181,253,0.04)" stroke="rgba(196,181,253,0.4)" strokeWidth="1.2"
                          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} />
                        {/* Left Face */}
                        <motion.polygon points="110,80 160,105 160,155 110,130" 
                          fill="rgba(196,181,253,0.02)" stroke="rgba(196,181,253,0.3)" strokeWidth="1.2"
                          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} />
                        {/* Right Face */}
                        <motion.polygon points="160,105 210,80 210,130 160,155" 
                          fill="rgba(196,181,253,0.03)" stroke="rgba(196,181,253,0.35)" strokeWidth="1.2"
                          initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} />

                        {/* Ribbon wrapping */}
                        {/* Vertical ribbon on left face */}
                        <line x1="135" y1="92" x2="135" y2="142" stroke="rgba(196,181,253,0.7)" strokeWidth="3" />
                        {/* Vertical ribbon on right face */}
                        <line x1="185" y1="92" x2="185" y2="142" stroke="rgba(196,181,253,0.7)" strokeWidth="3" />
                        {/* Ribbon crossing top face */}
                        <line x1="135" y1="92" x2="185" y2="67" stroke="rgba(196,181,253,0.7)" strokeWidth="3" />
                        <line x1="135" y1="67" x2="185" y2="92" stroke="rgba(196,181,253,0.7)" strokeWidth="3" />

                        {/* Bow tie on top */}
                        <motion.circle cx="160" cy="80" r="5" fill="#f0ede8" stroke="rgba(196,181,253,0.8)" strokeWidth="1"
                          animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }} />
                        <path d="M 160 80 Q 150 70 145 78 Q 150 82 160 80" fill="rgba(196,181,253,0.3)" stroke="rgba(196,181,253,0.6)" strokeWidth="1" />
                        <path d="M 160 80 Q 170 70 175 78 Q 170 82 160 80" fill="rgba(196,181,253,0.3)" stroke="rgba(196,181,253,0.6)" strokeWidth="1" />

                        {/* Scanning beam animation */}
                        <motion.line x1="60" y1="35" x2="260" y2="35" stroke="rgba(196,181,253,0.85)" strokeWidth="1.5"
                          filter="url(#glow)"
                          animate={{ y: [0, 130, 0] }}
                          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }} />

                        {/* Badge */}
                        <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.0 }}>
                          <rect x="105" y="170" width="110" height="20" rx="3" fill="rgba(196,181,253,0.06)" stroke="rgba(196,181,253,0.2)" strokeWidth="1" />
                          <text x="160" y="182" textAnchor="middle" fontSize="7" fill="rgba(196,181,253,0.85)" fontFamily="monospace">WebAR: Active 3D Render</text>
                        </motion.g>
                        
                        <defs>
                          <filter id="glow">
                            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                            <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
                          </filter>
                        </defs>
                      </svg>
                    )}

                    {activeProject.title === "Atelier AI" && (
                      <div className="flex items-center justify-center gap-6 w-full h-full">
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-9 h-9 rounded-lg border border-muted/30 bg-surface/50 flex items-center justify-center text-[10px] font-mono text-muted">🧍</div>
                          <span className="text-[7px] font-mono text-muted/60 uppercase">Model</span>
                        </div>
                        <span className="text-accent/40 font-mono">+</span>
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-9 h-9 rounded-lg border border-muted/30 bg-surface/50 flex items-center justify-center text-[10px] font-mono text-muted">👕</div>
                          <span className="text-[7px] font-mono text-muted/60 uppercase">Garment</span>
                        </div>
                        <span className="text-accent font-mono">➜</span>
                        <div className="flex flex-col items-center gap-1">
                          <div className="w-11 h-11 rounded-lg border border-accent bg-accent/10 flex items-center justify-center shadow-[0_0_15px_rgba(196,181,253,0.35)] animate-pulse">
                            <span className="text-base">✨</span>
                          </div>
                          <span className="text-[7px] font-mono text-accent uppercase tracking-widest font-semibold">Try-On</span>
                        </div>
                      </div>
                    )}

                    {activeProject.title === "StuWallet" && (
                      <div className="flex items-center justify-center gap-8 w-full h-full">
                        <div className="flex flex-col items-center gap-1">
                          <div className="text-2xl">💳</div>
                          <span className="text-[7px] font-mono text-muted/60 uppercase">Expense</span>
                        </div>
                        <span className="text-accent/40 font-mono">➜</span>
                        <div className="flex flex-col items-center gap-2 border border-accent/20 bg-accent/[0.02] px-4 py-2 rounded-lg">
                          <span className="text-[8px] font-mono text-accent uppercase tracking-wider">Classification</span>
                          <span className="text-xs font-mono font-bold text-accent bg-accent/10 px-2 py-0.5 rounded border border-accent/20">LOW RISK</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Row 2: Challenge & Solution Side-by-Side (Large spacing, editorial layout) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 border-t border-border/40 mt-10 md:mt-24 pt-10 md:pt-24">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-3 block">
                    The Challenge
                  </span>
                  <p className="text-sm md:text-base text-muted leading-relaxed">
                    {activeProject.problem}
                  </p>
                </div>
                
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-3 block">
                    The Solution
                  </span>
                  <p className="text-sm md:text-base text-muted leading-relaxed">
                    {activeProject.solution}
                  </p>
                </div>
              </div>

              {/* Row 3: Features & Tech Stack Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 border-t border-border/40 mt-10 md:mt-24 pt-10 md:pt-24">
                {/* Features Checklist */}
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-4 block">
                    Key Features
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-muted">
                    {activeProject.features?.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <span className="text-accent shrink-0 font-bold">✔</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tech Stack Pills (Clean cards, not squished text) */}
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-4 block">
                    Tech Stack
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="glass px-3.5 py-2 text-xs text-foreground/80 border border-border/80 rounded-lg shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Row 4: Results highlight & Action Buttons */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-t border-border/40 mt-10 md:mt-24 pt-10 md:pt-24 pb-8">
                {/* Impact / Quote */}
                <div className="max-w-2xl">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-accent mb-2 block">
                    Impact & Results
                  </span>
                  <p className="text-base md:text-lg text-accent font-medium italic leading-relaxed">
                    &ldquo;{activeProject.results}&rdquo;
                  </p>
                </div>

                {/* Action CTA Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 shrink-0 w-full sm:w-auto">
                  <Magnetic strength={0.15}>
                    <a
                      href={activeProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card bg-accent text-background font-semibold text-xs uppercase tracking-wider py-3.5 px-6 rounded-lg transition-transform hover:scale-[1.02] text-center w-full sm:w-auto"
                    >
                      GitHub Repository
                    </a>
                  </Magnetic>
                  
                  <Magnetic strength={0.15}>
                    <a
                      href={activeProject.demo}
                      className="glass-card font-semibold text-xs uppercase tracking-wider py-3.5 px-6 rounded-lg transition-all hover:border-accent hover:text-accent border border-border text-muted text-center w-full sm:w-auto"
                    >
                      Live Demo
                    </a>
                  </Magnetic>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
