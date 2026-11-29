import type { Metadata } from "next";

import { FadeIn } from "@/components/motion/fade-in";
import { MachineCard } from "@/components/machines/machine-card";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { StaggerItem, StaggerList } from "@/components/motion/reveal";
import { getMachines, toMapMarker } from "@/lib/machines";

export const metadata: Metadata = {
  title: "Automaten",
  description: "Alle maicardz-Automaten auf der Karte, mit Öffnungszeiten und aktuellem Bestand.",
};

export default function MachinesPage() {
  const machines = getMachines();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12">
      <FadeIn className="flex flex-col gap-3">
        <span className="font-mono text-xs tracking-wide text-brand uppercase">Standorte</span>
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Automaten</h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Finde einen Automaten in deiner Nähe und sieh nach, was gerade drin ist.
        </p>
      </FadeIn>

      <FadeIn delay="short">
        <MachineMapLoader markers={machines.map(toMapMarker)} className="h-80 shadow-xl shadow-brand/5 sm:h-112" />
      </FadeIn>

      <StaggerList className="grid gap-4 sm:grid-cols-2">
        {machines.map((machine, index) => (
          <StaggerItem key={machine.slug}>
            <MachineCard machine={machine} index={index} />
          </StaggerItem>
        ))}
      </StaggerList>
    </div>
  );
}
