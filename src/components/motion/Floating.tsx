"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type FloatingProps = {
  children?: React.ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
  delay?: number;
};

export default function Floating({
  children,
  className = "",
  duration = 6,
  distance = 16,
  delay = 0,
}: FloatingProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      animate={{ y: [-distance / 2, distance / 2, -distance / 2] }}
      transition={{
        duration,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
