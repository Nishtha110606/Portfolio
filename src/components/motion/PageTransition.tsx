"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function PageTransition({
  children,
  show,
}: {
  children: React.ReactNode;
  show: boolean;
}) {
  const reduced = useReducedMotion();

  if (!show) return null;

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO, delay: 0.1 }}
    >
      {children}
    </motion.div>
  );
}
