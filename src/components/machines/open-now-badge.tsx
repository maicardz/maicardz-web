"use client";

import { useSyncExternalStore } from "react";
import { cn } from "cn";

import { getOpeningState } from "@/lib/machines/opening-state";
import type { Machine } from "@/lib/machines/types";

// Uhr, die einmal pro Minute tickt. Auf dem Server (und vor der Hydration) gibt es keine Uhrzeit.
function subscribeMinute(onChange: () => void) {
  const id = window.setInterval(onChange, 30_000);
  return () => window.clearInterval(id);
}
const currentMinute = () => Math.floor(Date.now() / 60_000);

/** Live-Hinweis „Jetzt geöffnet · bis 20:00“ bzw. „Geschlossen · öffnet morgen 08:00“ (Zeit in Deutschland). */
export function OpenNowBadge({ hours, className }: { hours: Machine["openingHours"]; className?: string }) {
  const minute = useSyncExternalStore(subscribeMinute, currentMinute, () => null);
  if (minute === null) return null;
  const state = getOpeningState(hours, new Date(minute * 60_000));
  if (!state) return null;

  const label = state.open
    ? `Jetzt geöffnet · bis ${state.until}`
    : state.next
      ? `Geschlossen · öffnet ${state.next.label} ${state.next.time}`
      : "Geschlossen";

  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] font-medium tracking-wide uppercase",
        state.open ? "border-emerald-500/30 text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
        className,
      )}
    >
      {label}
    </span>
  );
}
