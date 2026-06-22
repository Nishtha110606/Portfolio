"use client";

import { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig, navItems } from "@/data/portfolio";
import Magnetic from "@/components/motion/Magnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 120], [1, 0.95]);

  return (
    <motion.header
      ref={headerRef}
      style={{ opacity: reduced ? 1 : headerOpacity }}
      className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
    >
      <div className="container-site relative flex items-center justify-between py-5 md:py-7 pointer-events-auto">
        <Magnetic strength={0.25}>
          <a
            href="#"
            className="text-display text-sm tracking-tight text-foreground transition-opacity hover:opacity-60"
            aria-label="Back to top"
          >
            {siteConfig.initials}
          </a>
        </Magnetic>

        {/* Center: Top navigation positioned at the exact visual center of the viewport */}
        <nav
          className="absolute left-1/2 -translate-x-1/2 flex items-center gap-6 sm:gap-8 md:gap-12"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Magnetic key={item.href} strength={0.2}>
              <a
                href={item.href}
                className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted transition-colors hover:text-foreground md:text-xs"
              >
                {item.label}
              </a>
            </Magnetic>
          ))}
        </nav>

        <Magnetic strength={0.2}>
          <a
            href="#contact"
            className="glass-subtle text-label link-underline hidden rounded-full px-5 py-2.5 text-foreground sm:inline-block"
          >
            Get in touch →
          </a>
        </Magnetic>
      </div>
    </motion.header>
  );
}
