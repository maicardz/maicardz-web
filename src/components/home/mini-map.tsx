"use client";

import { motion, type Variants } from "motion/react";

// Der Pin landet, sobald die Karte selbst sichtbar ist (der Pin startet teils außerhalb der Karte).
const pinDrop: Variants = {
  hidden: { y: -40, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 380, damping: 16, delay: 0.2 } },
};

/**
 * Stilisierte Karte als Deko (keine echte Karte, keine externen Dienste): ein paar Straßen, der See,
 * Koordinaten als Etikett und ein Pin, der beim Hereinscrollen landet.
 */
export function MiniMap({ label, lat, lng }: { label: string; lat: number; lng: number }) {
  return (
    <motion.div
      aria-hidden
      className="relative h-44 overflow-hidden bg-paper sm:h-52"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.5 }}
    >
      <svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        {/* See (Losheim am See) */}
        <path
          d="M-10 40 C 30 10, 95 18, 118 52 S 96 120, 52 128 S -20 100, -10 40 Z"
          className="fill-secondary stroke-border"
          strokeWidth="1.5"
        />
        {/* Hauptstraßen */}
        <g className="stroke-border" strokeWidth="11" strokeLinecap="round" fill="none">
          <path d="M-20 175 C 90 160, 170 150, 250 110 S 360 40, 430 30" />
          <path d="M150 -20 C 170 60, 200 120, 215 240" />
        </g>
        <g className="stroke-card" strokeWidth="7" strokeLinecap="round" fill="none">
          <path d="M-20 175 C 90 160, 170 150, 250 110 S 360 40, 430 30" />
          <path d="M150 -20 C 170 60, 200 120, 215 240" />
        </g>
        {/* Nebenstraßen */}
        <g className="stroke-border" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M230 120 L 300 200" />
          <path d="M268 92 L 330 150 L 420 140" />
          <path d="M60 165 L 90 230" />
          <path d="M300 60 L 250 -10" />
          <path d="M330 150 L 360 230" />
        </g>
        {/* Gebäude als Blöcke */}
        <g className="fill-muted">
          <rect x="262" y="118" width="44" height="30" rx="3" transform="rotate(-28 284 133)" />
          <rect x="300" y="160" width="30" height="22" rx="3" transform="rotate(-28 315 171)" />
          <rect x="88" y="190" width="34" height="20" rx="3" />
          <rect x="340" y="70" width="36" height="26" rx="3" transform="rotate(-20 358 83)" />
        </g>
      </svg>

      <span className="absolute top-[22%] left-[8%] font-mono text-[0.625rem] tracking-[0.2em] text-muted-foreground uppercase">
        See
      </span>
      <span className="absolute right-3 bottom-2.5 font-mono text-[0.625rem] text-muted-foreground tabular-nums">
        {lat.toFixed(4)}° N · {lng.toFixed(4)}° E
      </span>

      {/* Pin landet auf dem Standort, danach pulsiert er */}
      <div className="absolute top-[44%] left-[66%] -translate-x-1/2 -translate-y-full">
        <motion.div
          className="flex flex-col items-center transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none"
          variants={pinDrop}
        >
          <span className="mb-1.5 -rotate-3 rounded-md border bg-card px-2 py-0.5 font-heading text-xs font-bold whitespace-nowrap shadow-md">
            {label}
          </span>
          <span className="flex size-7 items-center justify-center rounded-full bg-brand shadow-lg shadow-brand/30">
            <span className="size-2.5 rounded-full bg-brand-foreground" />
          </span>
          <span className="h-2 w-0.5 bg-brand" />
        </motion.div>
        <span className="absolute -bottom-1 left-1/2 flex size-3 -translate-x-1/2">
          <span className="absolute inset-0 animate-live rounded-full bg-brand motion-reduce:hidden" />
          <span className="relative size-3 rounded-full border-2 border-card bg-brand" />
        </span>
      </div>
    </motion.div>
  );
}
