import type { Metadata } from "next";

import { MachineCard } from "@/components/machines/machine-card";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { getMachines, toMapMarker } from "@/lib/machines";

export const metadata: Metadata = {
  title: "Automaten",
  description: "Alle Maicardz-Automaten auf der Karte, mit Öffnungszeiten und aktuellem Bestand.",
};

export default function MachinesPage() {
  const machines = getMachines();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight">Automaten</h1>
        <p className="max-w-2xl text-muted-foreground">
          Finde einen Automaten in deiner Nähe und sieh nach, was gerade drin ist.
        </p>
      </header>

      <MachineMapLoader markers={machines.map(toMapMarker)} className="h-80 sm:h-112" />

      <ul className="grid gap-3 sm:grid-cols-2">
        {machines.map((machine) => (
          <li key={machine.slug}>
            <MachineCard machine={machine} />
          </li>
        ))}
      </ul>
    </div>
  );
}
