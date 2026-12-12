import type { Metadata } from "next";

import { MachineSpotlight } from "@/components/home/locations";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { FadeIn } from "@/components/motion/fade-in";
import { getMachines, toMapMarker } from "@/lib/machines";

export const metadata: Metadata = {
  title: "Automaten",
  description: "Alle maicardz-Automaten auf der Karte, mit Öffnungszeiten und aktuellem Bestand.",
};

function Counter({ value, label }: { value: number; label: string }) {
  return (
    <span className="flex items-baseline gap-1.5 rounded-full border bg-card px-3 py-1">
      <span className="font-semibold text-brand tabular-nums">{String(value).padStart(2, "0")}</span>
      <span className="text-muted-foreground uppercase">{label}</span>
    </span>
  );
}

export default function MachinesPage() {
  const machines = getMachines();
  const cities = new Set(machines.map((machine) => machine.address.city)).size;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:py-16">
      <FadeIn className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          Finde deinen
          <br />
          <span className="text-brand">Automaten.</span>
        </h1>
        <div className="flex max-w-sm flex-col gap-3 sm:items-end sm:text-right">
          <p className="text-muted-foreground">
            Wo die Automaten stehen, wann sie offen haben und was gerade drin ist.
          </p>
          <p className="flex gap-2 font-mono text-xs">
            <Counter value={machines.length} label={machines.length === 1 ? "Automat" : "Automaten"} />
            <Counter value={cities} label={cities === 1 ? "Stadt" : "Städte"} />
          </p>
        </div>
      </FadeIn>

      <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr]">
        {/* Karte zuerst auf dem Handy, auf großen Bildschirmen rechts so hoch wie die Liste */}
        <FadeIn delay="short" className="relative lg:order-2">
          <MachineMapLoader
            markers={machines.map(toMapMarker)}
            className="h-72 rounded-3xl shadow-xl shadow-brand/5 sm:h-96 lg:h-full lg:min-h-96"
          />
          <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border bg-card/90 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase shadow-sm backdrop-blur-sm">
            Karte · {machines.length} {machines.length === 1 ? "Standort" : "Standorte"}
          </span>
        </FadeIn>

        <div className="flex flex-col gap-4 lg:order-1">
          {machines.map((machine, index) => (
            <FadeIn key={machine.slug} delay="short" className="flex-1">
              <MachineSpotlight machine={machine} index={index} showMap={false} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}
