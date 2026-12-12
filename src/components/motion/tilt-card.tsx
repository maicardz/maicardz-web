"use client";

import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { cn } from "cn";

type TiltCardProps = {
  children: React.ReactNode;
  className?: string;
  /** Maximale Neigung in Grad. */
  max?: number;
};

/**
 * Sammelkarten-Effekt: Die Karte neigt sich zum Mauszeiger, ein Holo-Glanz folgt ihm.
 * Nur mit Maus/Stift; auf Touch und bei „Bewegung reduzieren“ bleibt sie ruhig.
 * Die Bewegungswerte laufen über motion (style mit MotionValues), nicht über React-State.
 */
export function TiltCard({ children, className, max = 10 }: TiltCardProps) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 260, damping: 22, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [max, -max]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-max, max]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, oklch(1 0 0 / 0.4), transparent 60%)`;
  // Holo-Folie: Regenbogenstreifen wandern mit dem Zeiger, Glitzer läuft gegenläufig (Parallaxe).
  // Beides leuchtet nur rund um den Zeiger, wie Folie, die das Licht einfängt.
  const holoPosition = useMotionTemplate`${glareX} ${glareY}`;
  const sparkleX = useTransform(px, (v) => `${(1 - v) * 100}%`);
  const sparkleY = useTransform(py, (v) => `${(1 - v) * 100}%`);
  const sparklePosition = useMotionTemplate`${sparkleX} ${sparkleY}, ${glareX} ${sparkleY}`;
  const spotlight = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, black 0%, oklch(0 0 0 / 0.55) 35%, transparent 75%)`;

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width);
    py.set((event.clientY - rect.top) / rect.height);
  }

  function reset() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div className={cn("group/tilt perspective-distant", className)} onPointerMove={handleMove} onPointerLeave={reset}>
      {/* Gleicher Aufbau auf Server und Client; bei reduzierter Bewegung bleiben die Werte neutral. */}
      <motion.div style={{ rotateX, rotateY }} className="relative size-full rounded-[inherit] transform-3d">
        {children}
        <motion.div
          aria-hidden
          style={{ backgroundPosition: holoPosition, maskImage: spotlight, WebkitMaskImage: spotlight }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[repeating-linear-gradient(115deg,oklch(0.72_0.19_25/0.55)_0%,oklch(0.86_0.16_85/0.5)_4%,oklch(0.82_0.17_150/0.5)_8%,oklch(0.75_0.14_230/0.55)_12%,oklch(0.7_0.17_300/0.55)_16%,oklch(0.72_0.19_25/0.55)_20%)] bg-size-[300%_300%] opacity-0 mix-blend-color-dodge transition-opacity duration-300 group-hover/tilt:opacity-80 motion-reduce:hidden"
        />
        <motion.div
          aria-hidden
          style={{ backgroundPosition: sparklePosition, maskImage: spotlight, WebkitMaskImage: spotlight }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(oklch(1_0_0/0.9)_0.5px,transparent_1.2px),radial-gradient(oklch(1_0_0/0.6)_0.5px,transparent_1.4px)] bg-size-[9px_9px,13px_13px] opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover/tilt:opacity-100 motion-reduce:hidden"
        />
        <motion.div
          aria-hidden
          style={{ backgroundImage: glare }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 mix-blend-soft-light transition-opacity duration-300 group-hover/tilt:opacity-100 motion-reduce:hidden"
        />
      </motion.div>
    </div>
  );
}
