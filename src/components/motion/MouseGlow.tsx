"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function MouseGlow() {
  const reduced = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (reduced) return;

    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [reduced, mouseX, mouseY]);

  if (reduced) return null;

  return (
    <motion.div
      className="pointer-events-none fixed z-[1] hidden md:block"
      style={{
        left: springX,
        top: springY,
        x: "-50%",
        y: "-50%",
      }}
      aria-hidden="true"
    >
      <div className="h-[500px] w-[500px] rounded-full bg-accent/[0.04] blur-[100px]" />
    </motion.div>
  );
}
