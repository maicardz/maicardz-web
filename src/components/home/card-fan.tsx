"use client";

import { useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

import { Logo } from "@/components/brand";
import { TearingPack } from "@/components/booster-pack";
import { CardBack } from "@/components/card-back";

/** Sekunden bis die Lasche abreißt; danach springen die Karten heraus. */
const TEAR_AT = 0.95;

const cards = [
  { rotate: -16, x: -88, y: 18, delay: TEAR_AT + 0.15, float: 0 },
  { rotate: 14, x: 88, y: 22, delay: TEAR_AT + 0.27, float: 0.8 },
  { rotate: -2, x: 0, y: 0, delay: TEAR_AT + 0.39, float: 0.4 },
];

/**
 * Aufgefächerter Stapel Kartenrückseiten im maicardz-Design.
 * Beim Laden wird ein Booster geöffnet und die Karten springen heraus; danach schweben sie leicht,
 * folgen dem Mauszeiger und drehen sich bei Klick einmal um.
 */
export function CardFan() {
  const reduce = useReducedMotion();
  const [flips, setFlips] = useState(() => cards.map(() => 0));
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
      className="relative mx-auto flex h-80 w-full max-w-md items-center justify-center overflow-x-clip perspective-distant sm:h-96"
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

      <motion.div style={{ rotateX, rotateY }} className="relative h-56 w-40 transform-3d max-sm:scale-75 sm:h-64 sm:w-46">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            // Flach (kein transform-3d): jede Karte dreht sich in ihrem eigenen 3D-Raum und schneidet so
            // beim Umdrehen nicht durch die Nachbarkarten.
            className="absolute inset-0"
            initial={{ rotate: 0, x: 0, y: 70, scale: 0.8, opacity: 0 }}
            animate={{ rotate: card.rotate, x: card.x, y: card.y, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 170, damping: 13, delay: card.delay }}
          >
            <motion.div
              className="size-full perspective-distant"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2.6 + card.float }}
            >
              {/* Klick dreht die Karte einmal um die eigene Achse; Rückseite auf beiden Seiten */}
              <motion.div
                className="relative size-full cursor-pointer transform-3d"
                animate={{ rotateY: flips[index] * 360 }}
                transition={{ type: "spring", stiffness: 90, damping: 14 }}
                whileTap={{ scale: 0.97 }}
                onTap={() => setFlips((prev) => prev.map((count, i) => (i === index ? count + 1 : count)))}
              >
                <div className="size-full backface-hidden">
                  <CardBack />
                </div>
                <div className="absolute inset-0 rotate-y-180 backface-hidden">
                  <CardBack />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>

      {/* Booster: steigt auf, reißt oben auf, die Karten springen heraus, die leere Packung fällt weg */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center max-sm:scale-75">
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: [120, 40, 40, 220], opacity: [0, 1, 1, 0] }}
          transition={{ duration: 2.2, times: [0, 0.22, 0.5, 1], ease: "easeInOut" }}
        >
          <TearingPack tearAt={TEAR_AT} className="w-36 text-brand sm:w-40">
            <div className="dark flex aspect-square w-3/4 items-center justify-center rounded-xl bg-card p-2 shadow-inner">
              <Logo className="w-full" />
            </div>
          </TearingPack>
        </motion.div>
      </div>
    </div>
  );
}