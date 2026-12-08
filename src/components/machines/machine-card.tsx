import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, ClockIcon, LayersIcon, MapPinIcon } from "lucide-react";

import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import type { Machine } from "@/lib/machines/types";

export function MachineCard({ machine, index }: { machine: Machine; index?: number }) {
  return (
    <Link
      href={`/automaten/${machine.slug}`}
      className="group relative flex h-full flex-col gap-5 overflow-hidden rounded-2xl border bg-card p-5 transition-all duration-300 outline-none hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <div className="flex items-start justify-between gap-4">
        <MachineStatusBadge status={machine.status} />
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
          <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>
      <div className="flex flex-col gap-1">
        {index !== undefined ? (
          <span className="font-mono text-xs text-muted-foreground">Automat {String(index + 1).padStart(2, "0")}</span>
        ) : null}
        <h3 className="text-2xl font-bold tracking-tight">{machine.name}</h3>
      </div>
      <dl className="mt-auto flex flex-col gap-1.5 text-sm text-muted-foreground">
        <div>
          <dt className="sr-only">Adresse</dt>
          <dd className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
            {machine.address.street}, {machine.address.postalCode} {machine.address.city}
          </dd>
        </div>
        <div>
          <dt className="sr-only">Öffnungszeiten</dt>
          <dd className="flex items-start gap-2">
            <ClockIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
            {machine.openingHours.map((entry) => `${entry.days} ${entry.hours}`).join(" · ")}
          </dd>
        </div>
      </dl>
      {machine.status === "geplant" ? null : (
        <span className="flex items-center gap-2 border-t pt-4 text-sm font-semibold text-brand">
          <LayersIcon className="size-4" aria-hidden />
          Sortiment ansehen
          <ArrowRightIcon
            className="size-4 transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
            aria-hidden
          />
        </span>
      )}
      {/* Roter Bogen als Akzent, wie im Logo */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-16 -bottom-16 size-40 rounded-full border-2 border-brand/0 transition-colors duration-500 group-hover:border-brand/30"
      />
    </Link>
  );
}
