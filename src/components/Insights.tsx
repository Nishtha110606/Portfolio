"use client";

import { insights } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";

export default function Insights() {
  return (
    <section className="section-padding relative">
      <div className="container-site">
        <FadeIn className="grid-12 mb-12 md:mb-16">
          <p className="text-label col-span-12 mb-4">From the desk</p>
          <TextReveal
            text="Thoughts & writing."
            as="h2"
            className="text-display col-span-12 text-[clamp(2rem,4vw,3.5rem)] md:col-span-8"
          />
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {insights.map((item, i) => (
            <FadeIn key={item.title} delay={i * 0.08}>
              <TiltCard maxTilt={4}>
                <article className="glass-card group h-full cursor-pointer rounded-sm p-5 md:p-6">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-label">+{item.readTime} read</span>
                    <span className="text-label">{item.date}</span>
                  </div>
                  <h3 className="text-display text-base transition-colors group-hover:text-accent md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-2">
                    {item.excerpt}
                  </p>
                </article>
              </TiltCard>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
