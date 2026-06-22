"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { siteConfig } from "@/data/portfolio";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  
  const [count, setCount] = useState(0);
  const [statusText, setStatusText] = useState("Initializing Workspace");
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();

  // 1. Exciting Background: Neural Network Particle Canvas
  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle class representing floating neural nodes
    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.radius = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
      }

      draw(c: CanvasRenderingContext2D) {
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fillStyle = "rgba(196, 181, 253, 0.4)";
        c.fill();
      }
    }

    const particles: Particle[] = Array.from({ length: 60 }, () => new Particle());

    // Mouse coordinates for interactive attraction
    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    // Main animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw(ctx);

        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          // Draw line if nodes are close
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(196, 181, 253, ${0.18 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Draw connections to mouse
        const mdx = particles[i].x - mouse.x;
        const mdy = particles[i].y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 180) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(196, 181, 253, ${0.22 * (1 - mdist / 180)})`;
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, [reduced]);

  // 2. Interactive Spotlight follow cursor
  useEffect(() => {
    if (reduced) return;
    const container = containerRef.current;
    const spotlight = spotlightRef.current;
    if (!container || !spotlight) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      gsap.to(spotlight, {
        x: x - 100, // half spotlight size
        y: y - 100,
        duration: 0.8,
        ease: "power2.out"
      });
    };

    container.addEventListener("mousemove", handleMouseMove);
    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
    };
  }, [reduced]);

  // 3. Cinematic GSAP timeline (includes count, reveal, hold phase, and auto-open)
  useEffect(() => {
    if (reduced) {
      setDone(true);
      onComplete();
      return;
    }

    const container = containerRef.current;
    const text = textRef.current;
    const counter = counterRef.current;
    const canvas = canvasRef.current;
    if (!container || !text || !counter) return;

    const chars = text.querySelectorAll(".char");
    
    // Set initial animations states
    gsap.set(chars, { y: 40, opacity: 0, scale: 0.85, rotateX: -30 });
    gsap.set(counter, { opacity: 0, y: 15 });
    if (canvas) gsap.set(canvas, { opacity: 0 });

    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    const counterObj = { value: 0 };

    tl.to(counter, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" })
      if (canvas) {
        tl.to(canvas, { opacity: 1, duration: 1.2, ease: "power2.out" }, "<");
      }
      
      // Countdown accelerates from 0 to 100
      tl.to(counterObj, {
        value: 100,
        duration: 1.8,
        ease: "power3.inOut",
        onUpdate: () => {
          setCount(Math.floor(counterObj.value));
        }
      }, "-=0.2")
      // Stagger letter entry in sync with the counter
      .to(chars, {
        y: 0,
        opacity: 1,
        scale: 1,
        rotateX: 0,
        stagger: 0.035,
        duration: 0.8,
        ease: "back.out(1.5)"
      }, "-=1.7")
      // Update status string to "READY" once reached 100
      .add(() => {
        setStatusText("Workspace Configured");
      })
      // Glow and hold phase (Shows name for 1.2 seconds, letting the user read it fully)
      .to(text, {
        filter: "drop-shadow(0 0 22px rgba(196, 181, 253, 0.9))",
        duration: 0.5,
        yoyo: true,
        repeat: 1
      })
      .to({}, { duration: 1.0 }) // Hold/Pause state
      // Auto-open cinematic gate transition
      .to(chars, {
        y: -80,
        opacity: 0,
        scale: 1.15,
        rotate: () => gsap.utils.random(-12, 12),
        stagger: 0.015,
        duration: 0.5,
        ease: "power3.in"
      })
      .to(counter, {
        opacity: 0,
        y: -15,
        duration: 0.35,
        ease: "power2.in"
      }, "<")
      if (canvas) {
        tl.to(canvas, { opacity: 0, duration: 0.4 }, "<");
      }
      tl.to(container, {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 0.8,
        ease: "power4.inOut"
      }, "-=0.25");

    return () => {
      tl.kill();
    };
  }, [onComplete, reduced]);

  if (done) return null;

  const nameChars = siteConfig.name.split("");

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background select-none overflow-hidden"
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      {/* 1. Canvas Neural network background */}
      {!reduced && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
        />
      )}

      {/* 2. Interactive Spotlight follow cursor */}
      {!reduced && (
        <div
          ref={spotlightRef}
          className="absolute h-[220px] w-[220px] rounded-full bg-accent/5 blur-[70px] pointer-events-none"
          style={{ transform: "translate3d(0, 0, 0)" }}
        />
      )}

      {/* Grid lines background overlay */}
      <div className="absolute inset-0 hero-grid opacity-10 pointer-events-none" />

      {/* Interactive Name letters */}
      <div 
        ref={textRef} 
        className="relative z-10 flex flex-wrap justify-center text-display text-[clamp(1.75rem,5.5vw,3.75rem)] font-bold tracking-tight text-foreground px-4 text-center"
        style={{ perspective: 800 }}
      >
        {nameChars.map((char, i) => (
          <span
            key={i}
            className="char inline-block origin-bottom transition-all duration-300 hover:text-accent hover:-translate-y-2 cursor-pointer"
            style={{ transformStyle: "preserve-3d" }}
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))}
      </div>

      {/* Countdown & Status */}
      <div 
        ref={counterRef} 
        className="absolute bottom-12 z-10 flex flex-col items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.25em] text-muted"
      >
        <span className="transition-all duration-500">{statusText}</span>
        <span className="text-accent text-sm font-semibold tabular-nums mt-0.5">
          {String(count).padStart(3, "0")}%
        </span>
      </div>
    </div>
  );
}
