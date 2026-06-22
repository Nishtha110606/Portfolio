"use client";

import { narrative } from "@/data/portfolio";
import TextReveal from "@/components/motion/TextReveal";
import FadeIn from "@/components/motion/FadeIn";
import Parallax from "@/components/motion/Parallax";

export default function Narrative() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-site">
        {narrative.map((item, index) => (
          <Parallax key={item.id} speed={0.15 + index * 0.05}>
            <div
              className={`grid-12 items-end py-14 md:py-20 ${
                index === narrative.length - 1 ? "" : "border-b border-border"
              }`}
            >
              <FadeIn direction="left" delay={0.1} className="col-span-2 md:col-span-1">
                <span className="text-label">{item.id}</span>
              </FadeIn>
              <div className="col-span-10 md:col-span-11">
                <TextReveal
                  text={item.text}
                  as="h2"
                  className={`text-display ${
                    index === narrative.length - 1
                      ? "text-[clamp(2rem,5vw,4rem)] text-accent"
                      : "text-[clamp(1.5rem,3.5vw,2.75rem)] text-foreground"
                  }`}
                  delay={0.15 + index * 0.1}
                />
              </div>
            </div>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
