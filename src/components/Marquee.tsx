"use client";

import { siteConfig, marqueeItems } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Marquee() {
  const reduced = useReducedMotion();
  const doubled = [...marqueeItems, ...marqueeItems];

  return (
    <section
      className="relative overflow-hidden border-y border-border py-5 md:py-6"
      aria-hidden="true"
    >
      <div
        className={reduced ? "flex flex-wrap justify-center gap-x-8 gap-y-2" : "marquee-track"}
      >
        {(reduced ? marqueeItems : doubled).map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-6 flex items-center gap-6 whitespace-nowrap text-display text-[clamp(1.25rem,3vw,2.5rem)] text-border-light md:mx-8 md:gap-8"
          >
            {item}
            <span className="text-accent">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
