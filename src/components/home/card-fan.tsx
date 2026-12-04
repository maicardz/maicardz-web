"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import { Wordmark } from "@/components/brand";

const cards = [
  { rotate: -16, x: -88, y: 18, delay: 0.15, float: 0 },
  { rotate: 14, x: 88, y: 22, delay: 0.25, float: 0.8 },
  { rotate: -2, x: 0, y: 0, delay: 0.35, float: 0.4 },
];

/**
 * Aufgefächerter Stapel Kartenrückseiten im maicardz-Design.
 * Fächert beim Laden auf, schwebt leicht und folgt dem Mauszeiger.
 */
export function CardFan() {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 120, damping: 18 });
  const rotateX = useSpring(useTransform(my, [-1, 1], [10, -10]), { stiffness: 120, damping: 18 });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    my.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  }

  return (
    <div
      className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center perspective-distant sm:h-96"
      onPointerMove={handleMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-hidden
    >
      {/* Roter Bogen wie im Logo */}
      <svg viewBox="0 0 200 200" className="absolute size-72 text-brand sm:size-88">
        <motion.path
          d="M 30 100 A 70 70 0 0 1 170 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.2 }}
        />
        <motion.path
          d="M 170 100 A 70 70 0 0 1 30 100"
          fill="none"
          className="text-muted-foreground/40"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1], delay: 0.6 }}
        />
      </svg>

      <motion.div style={{ rotateX, rotateY }} className="relative h-56 w-40 transform-3d sm:h-64 sm:w-46">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            className="absolute inset-0"
            initial={{ rotate: 0, x: 0, y: 40, opacity: 0 }}
            animate={{ rotate: card.rotate, x: card.x, y: card.y, opacity: 1 }}
            transition={{ type: "spring", stiffness: 140, damping: 16, delay: card.delay }}
          >
            <motion.div
              className="size-full"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 + card.float }}
            >
              <CardBack />
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function CardBack() {
  return (
    <div className="relative flex size-full items-center justify-center overflow-hidden rounded-2xl border-4 border-neutral-100 bg-neutral-950 shadow-2xl shadow-black/30 dark:border-neutral-800">
      <div className="absolute inset-2 rounded-xl border border-brand/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,oklch(1_0_0/0.03)_0_2px,transparent_2px_10px)]" />
      {/* Kartenrückseite ist immer dunkel, daher Wordmark fest im Dark-Theme */}
      <div className="dark relative w-4/5">
        <Wordmark className="h-auto w-full" />
      </div>
    </div>
  );
}
