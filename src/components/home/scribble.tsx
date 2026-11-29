"use client";

import { motion } from "motion/react";

/** Handgezeichneter roter Strich unter einem Wort, wie der Unterstrich im Logo. */
export function Scribble({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 300 20"
        preserveAspectRatio="none"
        className="absolute -bottom-1 left-0 h-3 w-full text-brand sm:-bottom-2 sm:h-4"
      >
        <motion.path
          d="M4 14 C 60 6, 120 4, 180 8 S 270 12, 296 6"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1], delay: 0.5 }}
        />
      </svg>
    </span>
  );
}
