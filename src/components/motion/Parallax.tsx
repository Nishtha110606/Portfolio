"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ParallaxProps = {
  children: React.ReactNode;
  className?: string;
  speed?: number;
  direction?: "y" | "x";
};

export default function Parallax({
  children,
  className = "",
  speed = 0.3,
  direction = "y",
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const range = [-80 * speed, 80 * speed];
  const y = useTransform(scrollYProgress, [0, 1], range);
  const x = useTransform(scrollYProgress, [0, 1], range);

  if (reduced) {
    return <div ref={ref} className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      style={direction === "y" ? { y } : { x }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
