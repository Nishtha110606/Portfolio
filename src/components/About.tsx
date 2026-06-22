"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { aboutDetails, siteConfig } from "@/data/portfolio";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import Image from "next/image";
import TiltCard from "@/components/motion/TiltCard";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const sectionRef  = useRef<HTMLElement>(null);
  const labelRef    = useRef<HTMLParagraphElement>(null);
  const reduced     = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.6, ease: "power3.out",
          scrollTrigger: { trigger: labelRef.current, start: "top 88%", once: true } }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative bg-background py-20 md:py-28 lg:py-36 overflow-hidden"
    >
      {/* Ambient orbs */}
      <div className="absolute -left-64 top-1/4 h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[140px] pointer-events-none" />
      <div className="absolute -right-64 bottom-1/4 h-[400px] w-[400px] rounded-full bg-accent/[0.03] blur-[120px] pointer-events-none" />

      <div className="container-site relative z-10">
        
        {/* Section title */}
        <div className="mb-12 md:mb-16 text-center flex justify-center w-full">
          <p
            ref={labelRef}
            style={{ textAlign: "center" }}
            className="text-[11px] font-semibold uppercase tracking-[0.24em] text-accent opacity-0"
          >
            About Me
          </p>
        </div>

        {/* Content layout - Grid to place photo to the left on large viewports */}
        <div className="grid grid-cols-12 gap-10 lg:gap-16 items-center max-w-5xl mx-auto w-full">
          {/* Photo - Left Column */}
          <div className="col-span-12 lg:col-span-5 flex justify-center w-full order-1 lg:order-1 mb-6 lg:mb-0">
            <motion.div
              initial={reduced ? {} : { opacity: 0, scale: 0.92, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1.0, ease: EASE_OUT_EXPO, delay: 0.1 }}
              className="relative w-full max-w-[280px] sm:max-w-[320px]"
            >
              <div className="hero-photo-ring absolute -inset-4 rounded-2xl opacity-80 blur-sm md:-inset-5" />
              <TiltCard maxTilt={6}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl shadow-2xl shadow-black/80" style={{background: '#030303'}}>
                  {/* Dramatic dark vignette - top */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/70 via-transparent to-black/85" />
                  {/* Side vignettes for cinematic look */}
                  <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/60 via-transparent to-black/50" />
                  {/* Purple atmospheric glow from below */}
                  <div className="absolute bottom-0 left-0 right-0 h-2/3 z-10 bg-gradient-to-t from-[rgba(140,110,220,0.38)] via-[rgba(160,130,230,0.12)] to-transparent" />
                  {/* Spotlight effect - center top */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[45%] z-10" style={{background: 'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 70%)'}} />
                  {/* Purple edge atmospheric */}
                  <div className="absolute inset-0 z-10" style={{boxShadow: 'inset 0 0 80px rgba(140,110,220,0.28), inset 0 0 30px rgba(0,0,0,0.75)'}} />
                  <Image
                    src={siteConfig.photo}
                    alt={`${siteConfig.name} — About Me`}
                    fill
                    className="object-cover object-[center_68%] scale-[2.2] origin-[center_68%] grayscale-[15%] contrast-[1.08] brightness-[0.82]"
                    priority
                    sizes="(max-width: 768px) 90vw, 320px"
                  />
                </div>
              </TiltCard>
            </motion.div>
          </div>

          {/* Paragraphs - Right Column */}
          <div className="col-span-12 lg:col-span-7 flex flex-col gap-6 md:gap-8 items-center lg:items-start w-full order-2 lg:order-2">
            {aboutDetails.paragraphs.map((para, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, ease: EASE_OUT_EXPO, delay: idx * 0.08 }}
                className={`leading-relaxed text-muted/80 hover:text-foreground/90 transition-colors duration-300 w-full text-center lg:text-left ${
                  idx === aboutDetails.paragraphs.length - 1
                    ? "text-lg md:text-xl font-medium text-accent/90 italic pl-0"
                    : "text-base md:text-lg"
                }`}
              >
                {para}
              </motion.p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
