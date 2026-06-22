"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface TrailPoint {
  x: number;
  y: number;
  age: number;
  maxAge: number;
}

const TRAIL_MAX      = 35;
const TRAIL_INTERVAL = 2;
const PLEXUS_DIST    = 120;

// Light lavender-white
const R = 220, G = 210, B = 255;
const lv = (a: number) => `rgba(${R},${G},${B},${a.toFixed(3)})`;

export default function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced   = useReducedMotion();
  const [visible,  setVisible]  = useState(false);
  const [clicking, setClicking] = useState(false);

  const rawX = useMotionValue(-500);
  const rawY = useMotionValue(-500);
  const ringX = useSpring(rawX, { stiffness: 140, damping: 20, mass: 0.5 });
  const ringY = useSpring(rawY, { stiffness: 140, damping: 20, mass: 0.5 });

  useEffect(() => {
    if (reduced) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const canvas = canvasRef.current!;
    const ctx    = canvas.getContext("2d")!;

    let animId: number;
    let frame  = 0;
    let mouse  = { x: -500, y: -500 };

    const trail: TrailPoint[] = [];

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const onEnter = () => setVisible(true);
    const onLeave = () => setVisible(false);
    const onDown  = () => setClicking(true);
    const onUp    = () => setClicking(false);
    window.addEventListener("mouseenter", onEnter);
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown",  onDown);
    window.addEventListener("mouseup",    onUp);

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      mouse = { x: e.clientX, y: e.clientY };
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });

    const draw = () => {
      frame++;

      // ALWAYS clear fully so page remains visible
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // ── Spawn trail point every N frames ──────────
      if (frame % TRAIL_INTERVAL === 0 && mouse.x > -400) {
        if (trail.length >= TRAIL_MAX) trail.shift();
        trail.push({ x: mouse.x, y: mouse.y, age: 0, maxAge: TRAIL_MAX * TRAIL_INTERVAL });
      }

      // Age out old trail points
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].age++;
        if (trail[i].age > trail[i].maxAge) trail.splice(i, 1);
      }

      // ── Draw plexus geometric shapes (triangles) ──
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let i = 0; i < trail.length; i++) {
        const a = trail[i];
        const ta = 1 - a.age / a.maxAge;
        for (let j = i + 1; j < trail.length; j++) {
          const b = trail[j];
          const tb = 1 - b.age / b.maxAge;
          const distAB = Math.hypot(b.x - a.x, b.y - a.y);
          if (distAB >= PLEXUS_DIST) continue;

          for (let k = j + 1; k < trail.length; k++) {
            const c = trail[k];
            const tc = 1 - c.age / c.maxAge;
            const distBC = Math.hypot(c.x - b.x, c.y - b.y);
            const distCA = Math.hypot(a.x - c.x, a.y - c.y);

            if (distBC < PLEXUS_DIST && distCA < PLEXUS_DIST) {
              const minT = Math.min(ta, tb, tc);
              // Draw a soft translucent triangle to form rich geometric facets
              const alpha = minT * 0.09 * (1 - (distAB + distBC + distCA) / (3 * PLEXUS_DIST));
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.lineTo(c.x, c.y);
              ctx.closePath();
              ctx.fillStyle = lv(alpha);
              ctx.fill();
            }
          }
        }
      }
      ctx.restore();

      // ── Draw plexus web lines ──────────────────────
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.lineWidth = 1.0;
      for (let i = 0; i < trail.length; i++) {
        const a  = trail[i];
        const ta = 1 - a.age / a.maxAge;

        // Line from latest trail point toward cursor tip
        if (i === trail.length - 1) {
          const d = Math.hypot(mouse.x - a.x, mouse.y - a.y);
          if (d < PLEXUS_DIST * 2.2) {
            const alpha = ta * 0.6 * (1 - d / (PLEXUS_DIST * 2.2));
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = lv(alpha);
            ctx.stroke();
          }
        }

        // Lines between nearby trail points
        for (let j = i + 1; j < trail.length; j++) {
          const b    = trail[j];
          const dist = Math.hypot(b.x - a.x, b.y - a.y);
          if (dist < PLEXUS_DIST) {
            const tb    = 1 - b.age / b.maxAge;
            const alpha = Math.min(ta, tb) * 0.52 * (1 - dist / PLEXUS_DIST);
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = lv(alpha);
            ctx.stroke();
          }
        }

        // Node dots on trail
        ctx.beginPath();
        ctx.arc(a.x, a.y, 1.2 + ta * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = lv(ta * 0.65);
        ctx.fill();
      }
      ctx.restore();

      // ── Bright cursor tip ──────────────────────────
      if (mouse.x > -400) {
        ctx.save();
        ctx.globalCompositeOperation = "screen";

        // Soft outer halo
        const halo = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 22);
        halo.addColorStop(0,   lv(0.55));
        halo.addColorStop(0.5, lv(0.18));
        halo.addColorStop(1,   lv(0));
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 22, 0, Math.PI * 2);
        ctx.fillStyle = halo;
        ctx.fill();

        // Sharp bright core
        ctx.shadowColor = `rgb(${R},${G},${B})`;
        ctx.shadowBlur  = 10;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = lv(1);
        ctx.fill();
        ctx.restore();
      }

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize",     resize);
      window.removeEventListener("mousemove",  onMove);
      window.removeEventListener("mouseenter", onEnter);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown",  onDown);
      window.removeEventListener("mouseup",    onUp);
    };
  }, [reduced, rawX, rawY]);

  if (reduced) return null;

  return (
    <>
      {/* Transparent canvas — NEVER fills background */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-[9997] hidden md:block"
        aria-hidden="true"
      />

      {/* Trailing ring */}
      <motion.div
        className="pointer-events-none fixed z-[9998] hidden md:block"
        style={{ left: ringX, top: ringY, x: "-50%", y: "-50%" }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25 }}
        aria-hidden="true"
      >
        <motion.div
          className="rounded-full border"
          animate={{
            width:       clicking ? 22 : 36,
            height:      clicking ? 22 : 36,
            borderColor: clicking
              ? "rgba(230,220,255,0.8)"
              : "rgba(220,210,255,0.3)",
          }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
        />
      </motion.div>
    </>
  );
}
