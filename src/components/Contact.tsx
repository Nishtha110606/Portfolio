"use client";

import { useState } from "react";
import { siteConfig } from "@/data/portfolio";
import FadeIn from "@/components/motion/FadeIn";
import TextReveal from "@/components/motion/TextReveal";
import TiltCard from "@/components/motion/TiltCard";
import Magnetic from "@/components/motion/Magnetic";

// Custom SVG Icons
const LinkedInIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
  </svg>
);

const GitHubIcon = () => (
  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
  </svg>
);

const EmailIcon = () => (
  <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
  </svg>
);

export default function Contact() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !message) {
      alert("Please fill in your Name and Message.");
      return;
    }
    
    // Construct pre-filled email mailto link
    const emailSubject = encodeURIComponent(subject || `Collaboration from ${name}`);
    const emailBody = encodeURIComponent(
      `Hello Nishtha,\n\nMy name is ${name}.\n\n${message}\n\nBest regards,\n${name}`
    );
    
    const mailtoUrl = `mailto:${siteConfig.email}?subject=${emailSubject}&body=${emailBody}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="section-padding relative bg-background">
      {/* Background radial highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[500px] w-[500px] rounded-full bg-accent/[0.02] blur-[120px] pointer-events-none" />

      <div className="container-site relative z-10">
        <div className="grid-12 items-start gap-y-12 lg:gap-y-0">
          
          {/* Left Column: Heading & Social Icons */}
          <div className="col-span-12 lg:col-span-6 flex flex-col justify-between h-full lg:pr-8 order-2 lg:order-1">
            <div>
              <FadeIn>
                <p className="text-label mb-6 text-accent">Connect</p>
              </FadeIn>
              
              {/* Professional Call-To-Action */}
              <TextReveal
                text="Let's build"
                as="h2"
                className="text-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] text-foreground"
                delay={0.1}
              />
              <FadeIn delay={0.25}>
                <h2 className="text-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] text-accent">
                  intelligent solutions
                </h2>
              </FadeIn>
              <TextReveal
                text="together."
                as="h2"
                className="text-display text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[0.95] text-foreground mt-1"
                delay={0.4}
              />
              
              <FadeIn delay={0.55} className="mt-8 max-w-lg">
                <p className="text-sm md:text-base leading-relaxed text-muted">
                  I am open to internships, AI/ML engineering or MERN Stack Developer roles, hackathons, or custom collaborations. If you want to integrate deep learning models, computer vision systems, or generative AI pipelines into production — let&apos;s talk.
                </p>
              </FadeIn>
            </div>

            {/* Social Icons Container with Animated Hover */}
            <div className="mt-10 md:mt-16">
              <FadeIn delay={0.6}>
                <p className="text-label mb-4 text-muted/60">Social Profiles</p>
              </FadeIn>
              
              <div className="flex gap-4 flex-wrap">
                {/* LinkedIn */}
                <FadeIn delay={0.65}>
                  <TiltCard maxTilt={8}>
                    <Magnetic strength={0.25}>
                      <a
                        href={siteConfig.social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Connect on LinkedIn"
                        className="h-12 w-12 rounded-lg bg-surface/30 border border-border/80 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/[0.04] shadow-lg shadow-black/20 transition-all duration-300 group"
                      >
                        <LinkedInIcon />
                      </a>
                    </Magnetic>
                  </TiltCard>
                </FadeIn>

                {/* GitHub */}
                <FadeIn delay={0.72}>
                  <TiltCard maxTilt={8}>
                    <Magnetic strength={0.25}>
                      <a
                        href={siteConfig.social.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Explore GitHub repositories"
                        className="h-12 w-12 rounded-lg bg-surface/30 border border-border/80 flex items-center justify-center text-muted hover:text-accent hover:border-accent/40 hover:bg-accent/[0.04] shadow-lg shadow-black/20 transition-all duration-300 group"
                      >
                        <GitHubIcon />
                      </a>
                    </Magnetic>
                  </TiltCard>
                </FadeIn>
              </div>
            </div>

            {/* Direct Email Link with Underline Effect */}
            <div className="mt-8">
              <FadeIn delay={0.8}>
                <p className="text-label text-muted/50">Direct Email</p>
                <div className="flex items-center gap-2 mt-1.5 group">
                  <span className="text-muted group-hover:text-accent transition-colors duration-300">
                    <EmailIcon />
                  </span>
                  <Magnetic strength={0.1}>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-display text-[clamp(0.85rem,2.2vw,1.6rem)] text-muted transition-colors hover:text-accent relative pb-1 link-underline break-all"
                    >
                      {siteConfig.email}
                    </a>
                  </Magnetic>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* Right Column: Send Message Form */}
          <div className="col-span-12 lg:col-span-6 lg:pl-6 order-1 lg:order-2">
            <FadeIn delay={0.3}>
              <div className="glass-card rounded-xl p-8 md:p-12 border border-border relative overflow-hidden group/form">
                
                {/* Visual subtle glowing top-bar on form focus */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-accent/0 via-accent/25 to-accent/0 opacity-60" />

                <h3 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Send Message
                </h3>
                <p className="text-sm text-muted mb-8">
                  Fill in the details below to compose an email. Clicking submit will directly launch your client.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name field */}
                  <div>
                    <label htmlFor="form-name" className="text-xs uppercase tracking-wider text-muted font-mono block mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="form-name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. John Doe"
                      required
                      className="bg-surface/40 border border-border/80 focus:border-accent focus:outline-none rounded-lg px-5 py-4 text-base text-foreground w-full placeholder:text-muted/50 transition-colors duration-300"
                    />
                  </div>

                  {/* Subject field */}
                  <div>
                    <label htmlFor="form-subject" className="text-xs uppercase tracking-wider text-muted font-mono block mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="form-subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. AI Engineering Collaboration"
                      className="bg-surface/40 border border-border/80 focus:border-accent focus:outline-none rounded-lg px-5 py-4 text-base text-foreground w-full placeholder:text-muted/50 transition-colors duration-300"
                    />
                  </div>

                  {/* Message field */}
                  <div>
                    <label htmlFor="form-message" className="text-xs uppercase tracking-wider text-muted font-mono block mb-2">
                      Message *
                    </label>
                    <textarea
                      id="form-message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about what you're building..."
                      required
                      rows={8}
                      className="bg-surface/40 border border-border/80 focus:border-accent focus:outline-none rounded-lg px-5 py-4 text-base text-foreground w-full placeholder:text-muted/50 resize-none transition-colors duration-300"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <Magnetic strength={0.15}>
                      <button
                        type="submit"
                        className="w-full bg-accent text-background font-semibold text-sm uppercase tracking-wider py-5 px-6 rounded-lg transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer flex items-center justify-center gap-2 group-hover:shadow-[0_0_18px_rgba(196,181,253,0.22)]"
                      >
                        Send Message →
                      </button>
                    </Magnetic>
                  </div>
                </form>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
