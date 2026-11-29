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
  // Regenbogen-Folie: fester, weicher Verlauf, dessen Position dem Zeiger folgt
  const holoPosition = useMotionTemplate`${glareX} ${glareY}`;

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
          style={{ backgroundPosition: holoPosition }}
          className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(115deg,transparent_25%,oklch(0.75_0.17_25/0.35)_38%,oklch(0.85_0.15_85/0.3)_46%,oklch(0.8_0.13_160/0.3)_54%,oklch(0.75_0.14_250/0.35)_62%,transparent_75%)] bg-size-[250%_250%] opacity-0 mix-blend-color-dodge transition-opacity duration-300 group-hover/tilt:opacity-70 motion-reduce:hidden"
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
