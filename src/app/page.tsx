import Link from "next/link";
import { MapPinIcon, SearchIcon, ShoppingBagIcon } from "lucide-react";

import { MachineCard } from "@/components/machines/machine-card";
import { Button } from "@/components/ui/button";
import { getMachines } from "@/lib/machines";

const steps = [
  { icon: MapPinIcon, title: "Automat finden", text: "Sieh auf der Karte, wo unsere Automaten stehen." },
  { icon: SearchIcon, title: "Bestand checken", text: "Schau vorher nach, welche Produkte gerade drin sind." },
  { icon: ShoppingBagIcon, title: "Vor Ort kaufen", text: "Bezahlen und mitnehmen, direkt am Automaten." },
];

export default function Home() {
  const machines = getMachines();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-4 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Trading Cards aus dem Automaten
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Booster, Displays und Zubehör für Pokémon, One Piece, Yu-Gi-Oh!, Lorcana und weitere TCGs. Sieh online
          nach, was gerade im Automaten ist.
        </p>
        <Button size="lg" className="w-fit" nativeButton={false} render={<Link href="/automaten" />}>
          Automaten finden
        </Button>
      </section>

      <section className="grid gap-6 sm:grid-cols-3" aria-label="So funktioniert's">
        {steps.map((step) => (
          <div key={step.title} className="flex flex-col gap-2">
            <step.icon className="size-6 text-muted-foreground" aria-hidden />
            <h2 className="font-heading font-semibold">{step.title}</h2>
            <p className="text-sm text-muted-foreground">{step.text}</p>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="automaten">
        <h2 id="automaten" className="font-heading text-2xl font-semibold tracking-tight">
          Unsere Automaten
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {machines.map((machine) => (
            <li key={machine.slug}>
              <MachineCard machine={machine} />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
