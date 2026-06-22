"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig, navItems } from "@/data/portfolio";
import Magnetic from "@/components/motion/Magnetic";
import { useReducedMotion } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const headerOpacity = useTransform(scrollY, [0, 120], [1, 0.95]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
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

          {/* Center: Top navigation — hidden on mobile, shown on md+ */}
          <nav
            className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-6 sm:gap-8 md:gap-12"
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

          {/* Right side: Get in touch (desktop) + Hamburger (mobile) */}
          <div className="flex items-center gap-3">
            <Magnetic strength={0.2}>
              <a
                href="#contact"
                className="glass-subtle text-label link-underline hidden rounded-full px-5 py-2.5 text-foreground sm:inline-block"
              >
                Get in touch →
              </a>
            </Magnetic>

            {/* Hamburger button — only on mobile */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="md:hidden flex flex-col items-center justify-center w-10 h-10 gap-[5px] rounded-lg border border-border/60 bg-surface/30 backdrop-blur-md transition-colors hover:border-accent/30"
            >
              <span
                className={`block h-[1.5px] w-5 bg-foreground transition-all duration-300 origin-center ${
                  menuOpen ? "translate-y-[6.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-foreground transition-all duration-300 ${
                  menuOpen ? "opacity-0 scale-x-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-5 bg-foreground transition-all duration-300 origin-center ${
                  menuOpen ? "-translate-y-[6.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center md:hidden"
            style={{
              background: "rgba(3,3,3,0.97)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
            }}
          >
            {/* Nav links */}
            <nav className="flex flex-col items-center gap-8 mb-12" aria-label="Mobile navigation">
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="text-display text-[clamp(2rem,8vw,3rem)] font-bold text-foreground hover:text-accent transition-colors duration-200"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            {/* Get in touch CTA */}
            <motion.a
              href="#contact"
              onClick={closeMenu}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="glass-subtle rounded-full px-8 py-3.5 text-sm font-semibold text-foreground border border-border/60 hover:border-accent/40 hover:text-accent transition-colors duration-300"
            >
              Get in touch →
            </motion.a>

            {/* Small accent line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="mt-12 text-[11px] uppercase tracking-[0.24em] text-muted"
            >
              {siteConfig.name}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
