import { cn } from "cn";

import type { MachineStatus } from "@/lib/machines/types";

const statusConfig = {
  aktiv: { label: "In Betrieb", dot: "bg-emerald-500", pulse: true },
  bald: { label: "Coming soon", dot: "bg-amber-500", pulse: false },
  wartung: { label: "Wartung", dot: "bg-brand", pulse: false },
  geplant: { label: "Demnächst", dot: "bg-muted-foreground", pulse: false },
} as const;

export function MachineStatusBadge({ status, className }: { status: MachineStatus; className?: string }) {
  const { label, dot, pulse } = statusConfig[status];
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border bg-card px-2.5 py-1 font-mono text-[0.6875rem] font-medium tracking-wide uppercase",
        className,
      )}
    >
      <span className="relative flex size-2">
        {pulse ? <span className={cn("absolute inset-0 animate-live rounded-full motion-reduce:hidden", dot)} /> : null}
        <span className={cn("relative size-2 rounded-full", dot)} />
      </span>
      {label}
    </span>
  );
}
