"use client";

import { audiences } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TiltCard from "@/components/motion/TiltCard";
import Magnetic from "@/components/motion/Magnetic";

export default function Audiences() {
  return (
    <section className="section-padding relative">
      <div className="container-site space-y-4 md:space-y-6">
        {audiences.map((audience, i) => (
          <FadeIn key={audience.id} delay={i * 0.1}>
            <TiltCard maxTilt={2}>
              <article className="glass-card group grid-12 items-center gap-6 rounded-sm p-6 md:gap-8 md:p-10 lg:p-12">
                <div className="col-span-12 md:col-span-2">
                  <p className="text-label text-accent">{audience.label}</p>
                </div>
                <div className="col-span-12 md:col-span-7">
                  <h3 className="text-display text-xl md:text-3xl">
                    {audience.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                    {audience.description}
                  </p>
                </div>
                <div className="col-span-12 md:col-span-3 md:text-right">
                  <Magnetic strength={0.25}>
                    <a
                      href={audience.href}
                      className="glass-subtle text-label link-underline inline-block rounded-full px-5 py-2.5 text-foreground transition-colors group-hover:text-accent"
                    >
                      {audience.cta} →
                    </a>
                  </Magnetic>
                </div>
              </article>
            </TiltCard>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
