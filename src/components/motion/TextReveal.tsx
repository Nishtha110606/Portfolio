"use client";

import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type TextRevealProps = {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
  by?: "word" | "char";
};

export default function TextReveal({
  text,
  className = "",
  as: Tag = "span",
  delay = 0,
  by = "word",
}: TextRevealProps) {
  const reduced = useReducedMotion();
  const units = by === "word" ? text.split(" ") : text.split("");

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={`${className} inline-flex flex-wrap`} aria-label={text}>
      {units.map((unit, i) => (
        <span key={`${unit}-${i}`} className="overflow-hidden inline-flex">
          <motion.span
            className="inline-block"
            initial={{ y: "110%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.7,
              ease: EASE_OUT_EXPO,
              delay: delay + i * (by === "word" ? 0.06 : 0.02),
            }}
          >
            {unit}
            {by === "word" && i < units.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
