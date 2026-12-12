import { cn } from "cn";

import { Logo } from "@/components/brand";

/** Kartenrückseite im maicardz-Design: im Hero-Kartenfächer und als Ersatz für fehlende Produktbilder. */
export function CardBack({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden rounded-2xl border-4 border-neutral-100 bg-neutral-950 shadow-2xl shadow-black/30 dark:border-neutral-800",
        className,
      )}
    >
      <div className="absolute inset-2 rounded-xl border border-brand/70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(1_0_0/0.12),transparent_60%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,oklch(1_0_0/0.03)_0_2px,transparent_2px_10px)]" />
      {/* Kartenrückseite ist immer dunkel, daher Logo fest im Dark-Theme */}
      <div className="dark relative w-4/5">
        <Logo className="w-full" />
      </div>
    </div>
  );
}
