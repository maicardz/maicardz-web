import Image from "next/image";
import { MapPinIcon } from "lucide-react";
import { cn } from "cn";

import { BrandName } from "@/components/brand";
import { Reveal } from "@/components/motion/reveal";
import type { Machine } from "@/lib/machines/types";

/**
 * Wegbeschreibung im Gebäude: nummerierte Schritte wie Fachnummern, am Ende der Automat.
 * Mit Foto stehen Schritte und Bild nebeneinander, ohne Foto laufen die Schritte auf breiten Bildschirmen quer.
 */
export function MachineDirections({ directions }: { directions: NonNullable<Machine["directions"]> }) {
  const { intro, steps, image } = directions;
  const horizontal = !image;

  return (
    <section id="weg" aria-labelledby="weg-titel" className={cn("grid scroll-mt-24 gap-4", image && "lg:grid-cols-[1.3fr_1fr]")}>
      <Reveal className="flex flex-col gap-6 rounded-3xl border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">Wegbeschreibung</span>
          <h2 id="weg-titel" className="text-3xl leading-[0.95] font-extrabold tracking-tight sm:text-4xl">
            So findest du <span className="text-brand">ihn.</span>
          </h2>
          {intro ? <p className="max-w-prose text-muted-foreground">{intro}</p> : null}
        </div>

        <ol className={cn("flex flex-col", horizontal && "sm:grid sm:auto-cols-fr sm:grid-flow-col sm:gap-4")}>
          {steps.map((step, index) => (
            <Step key={step} number={String(index + 1).padStart(2, "0")} horizontal={horizontal}>
              {step}
            </Step>
          ))}
          <Step number={<MapPinIcon className="size-4" aria-hidden />} horizontal={horizontal} last>
            <span className="font-semibold">
              Hier steht der <BrandName />
              -Automat
            </span>
          </Step>
        </ol>
      </Reveal>

      {image ? (
        <Reveal delay={0.1} className="relative aspect-4/5 overflow-hidden rounded-3xl border bg-muted lg:aspect-auto lg:min-h-96">
          {/* Automat steht rechts im Bild, deshalb dorthin ausrichten */}
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 28rem, 100vw"
            className="object-cover object-[75%_65%]"
          />
          <span className="absolute bottom-3 left-3 rounded-full border bg-card/90 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase shadow-sm backdrop-blur-sm">
            Vor Ort
          </span>
        </Reveal>
      ) : null}
    </section>
  );
}

function Step({
  number,
  horizontal,
  last = false,
  children,
}: {
  number: React.ReactNode;
  horizontal: boolean;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className={cn("relative flex items-start gap-4 pb-6 last:pb-0", horizontal && "sm:flex-col sm:gap-3 sm:pb-0")}>
      {/* Gestrichelte Linie zum nächsten Schritt */}
      {last ? null : (
        <span
          aria-hidden
          className={cn(
            "absolute top-9 bottom-1 left-5 border-l-2 border-dashed",
            horizontal && "sm:top-4 sm:right-0 sm:bottom-auto sm:left-12 sm:border-t-2 sm:border-l-0",
          )}
        />
      )}
      <span
        className={cn(
          "relative flex h-8 w-10 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold tabular-nums",
          last ? "border-brand bg-brand text-brand-foreground" : "bg-background text-muted-foreground",
        )}
      >
        {number}
      </span>
      <span className="pt-1.5 sm:pt-1">{children}</span>
    </li>
  );
}
