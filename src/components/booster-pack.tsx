"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "cn";

const teeth = 10;
const packPath = (() => {
  const w = 60 / teeth;
  let d = "M0 4";
  for (let i = 0; i < teeth; i++) d += ` L${i * w + w / 2} 0 L${(i + 1) * w} 4`;
  d += " L60 84";
  for (let i = teeth; i > 0; i--) d += ` L${i * w - w / 2} 88 L${(i - 1) * w} 84`;
  return `${d} Z`;
})();

/**
 * Boosterpackung mit gezackten Schweißnähten oben und unten. Farbe über `text-*`, Breite über `w-*`.
 * Inhalt (Icon, Logo) liegt mittig auf der Packung.
 */
export function BoosterPack({ className, children }: { className?: string; children?: React.ReactNode }) {
  const shine = useId();
  return (
    <div className={cn("pointer-events-none relative aspect-60/88 w-16 drop-shadow-lg", className)}>
      <svg viewBox="0 0 60 88" className="absolute inset-0 size-full" aria-hidden>
        <path d={packPath} fill="currentColor" />
        <path d={packPath} fill={`url(#${shine})`} />
        <defs>
          <linearGradient id={shine} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0.15" stopColor="white" stopOpacity="0" />
            <stop offset="0.35" stopColor="white" stopOpacity="0.28" />
            <stop offset="0.5" stopColor="white" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line x1="2" x2="58" y1="9" y2="9" stroke="black" strokeOpacity="0.2" />
        <line x1="2" x2="58" y1="79" y2="79" stroke="black" strokeOpacity="0.2" />
      </svg>
      {children ? <div className="absolute inset-0 flex items-center justify-center">{children}</div> : null}
    </div>
  );
}

/** So lange (s) wackelt die Packung, bevor sie aufreißt. */
export const WIGGLE_S = 0.4;

/**
 * Packung, die kurz wackelt und deren obere Lasche nach `tearAt` Sekunden abreißt.
 * Beim Aufreißen: Lichtblitz mit Strahlen und Folien-Konfetti. Auf- und Abtritt der ganzen Packung
 * steuert der Aufrufer.
 */
export function TearingPack({
  tearAt,
  className,
  children,
}: {
  tearAt: number;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <motion.div
      className="relative"
      animate={{ rotate: [0, -5, 5, -4, 4, -2, 0], scale: [1, 1.03, 1.03, 1.05, 1.05, 1.06, 1] }}
      transition={{ duration: WIGGLE_S, delay: Math.max(0, tearAt - WIGGLE_S), ease: "easeInOut" }}
    >
      <TearBurst at={tearAt} />
      <div className="[clip-path:inset(13%_0_0_0)]">
        <BoosterPack className={className}>{children}</BoosterPack>
      </div>
      <motion.div
        className="absolute inset-0 [clip-path:inset(0_0_87%_0)]"
        initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
        animate={{ x: [0, 8, 90], y: [0, -16, -110], rotate: [0, 8, 50], opacity: [1, 1, 0] }}
        transition={{ duration: 0.7, times: [0, 0.15, 1], ease: "easeOut", delay: tearAt }}
      >
        <BoosterPack className={className}>{children}</BoosterPack>
      </motion.div>
    </motion.div>
  );
}

const confettiColors = [
  "bg-brand",
  "bg-foreground",
  "bg-[oklch(0.86_0.16_85)]",
  "bg-[oklch(0.8_0.13_160)]",
  "bg-[oklch(0.75_0.14_250)]",
];

// Feste Flugbahnen (kein Zufall), damit Server und Client gleich rendern.
const confetti = Array.from({ length: 16 }, (_, i) => {
  const angle = -Math.PI / 2 + ((i / 15) * 2 - 1) * 1.25;
  const distance = 70 + ((i * 37) % 5) * 16;
  return {
    x: Math.round(Math.cos(angle) * distance),
    y: Math.round(Math.sin(angle) * distance),
    spin: (i % 2 ? 1 : -1) * (240 + ((i * 53) % 4) * 90),
    color: confettiColors[i % confettiColors.length],
    wide: i % 3 === 0,
  };
});

/** Lichtblitz, Strahlenkranz und Konfetti an der Abrisskante. */
function TearBurst({ at }: { at: number }) {
  return (
    <div aria-hidden className="pointer-events-none absolute top-[8%] left-1/2 motion-reduce:hidden">
      <motion.div
        className="absolute -top-40 -left-40 size-80 rounded-full bg-[radial-gradient(circle,oklch(1_0_0/0.55),oklch(0.86_0.16_85/0.25)_30%,transparent_65%)] mix-blend-screen"
        initial={{ scale: 0.2, opacity: 0 }}
        animate={{ scale: [0.2, 1.3, 1.6], opacity: [0, 1, 0] }}
        transition={{ duration: 1.1, times: [0, 0.25, 1], delay: at, ease: "easeOut" }}
      />
      <motion.div
        className="absolute -top-48 -left-48 size-96 rounded-full bg-[repeating-conic-gradient(oklch(1_0_0/0.16)_0deg_5deg,transparent_5deg_15deg)] mask-[radial-gradient(circle,black_15%,transparent_65%)] mix-blend-screen"
        initial={{ scale: 0.3, opacity: 0, rotate: 0 }}
        animate={{ scale: [0.3, 1, 1.15], opacity: [0, 0.9, 0], rotate: 50 }}
        transition={{ duration: 1.6, times: [0, 0.3, 1], delay: at, ease: "easeOut" }}
      />
      {confetti.map((piece, i) => (
        <motion.span
          key={i}
          className={cn("absolute -top-1 -left-1 rounded-[1px]", piece.wide ? "h-1.5 w-3" : "size-2", piece.color)}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 0 }}
          animate={{
            x: [0, piece.x, piece.x * 1.15],
            y: [0, piece.y, piece.y + 120],
            rotate: piece.spin,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 1.3, times: [0, 0.35, 1], delay: at + 0.03, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}
