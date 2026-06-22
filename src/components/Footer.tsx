"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { siteConfig } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Footer() {
  const leftRef = useRef<SVGSVGElement>(null);
  const rightRef = useRef<SVGSVGElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const L = leftRef.current;
    const R = rightRef.current;
    if (!L || !R) return;

    const fight = gsap.timeline({ repeat: -1, repeatDelay: 4 });
    gsap.set(L, { transformOrigin: "0% 100%" });
    gsap.set(R, { transformOrigin: "100% 100%" });

    fight
      .to(R, { x: 4, y: 1, rotation: 5, duration: 0.4 }, 0)
      .to(L, { x: 1, y: -1, rotation: 2, duration: 0.4 }, 0)
      .to(R, { x: -8, y: -2, rotation: -10, duration: 0.34 }, ">-0.05")
      .to(L, { x: -3, y: 1, rotation: 8, duration: 0.34 }, "<")
      .to([L, R], { x: 0, y: 0, rotation: 0, duration: 0.5, ease: "power2.out" });

    return () => {
      fight.kill();
    };
  }, [reduced]);

  return (
    <footer className="relative border-t border-border py-14 md:py-20">
      <div className="container-site">
        <div className="grid-12 items-end">
          <FadeIn className="col-span-12 md:col-span-6">
            <motion.p
              whileHover={reduced ? {} : { scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="text-display text-3xl md:text-5xl"
            >
              {siteConfig.initials}
            </motion.p>
            <p className="mt-4 text-sm text-muted">
              Built for presence. Not volume.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.15}
            className="col-span-12 mt-6 flex items-center justify-between md:col-span-6 md:mt-0 md:items-end"
          >
            <div className="flex items-end gap-2 opacity-40" aria-hidden="true">
              <svg
                ref={leftRef}
                width="24"
                height="48"
                viewBox="0 0 24 48"
                fill="none"
                className="text-muted"
              >
                <line x1="12" y1="48" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="12,0 20,12 4,12" fill="currentColor" opacity="0.6" />
              </svg>
              <svg
                ref={rightRef}
                width="24"
                height="48"
                viewBox="0 0 24 48"
                fill="none"
                className="text-muted"
              >
                <line x1="12" y1="48" x2="12" y2="8" stroke="currentColor" strokeWidth="1.5" />
                <polygon points="12,0 20,12 4,12" fill="currentColor" opacity="0.6" />
              </svg>
            </div>
            <p className="text-label">© {new Date().getFullYear()}</p>
          </FadeIn>
        </div>
      </div>
    </footer>
  );
}
