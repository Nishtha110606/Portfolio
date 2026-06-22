"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ShimmerTextProps = {
  text: string;
  className?: string;
  delay?: number;
};

export default function ShimmerText({
  text,
  className = "",
  delay = 0,
}: ShimmerTextProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <p className={className}>{text}</p>;
  }

  return (
    <motion.p
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE_OUT_EXPO, delay }}
      className={`hero-shimmer ${className}`}
    >
      {text}
    </motion.p>
  );
}
