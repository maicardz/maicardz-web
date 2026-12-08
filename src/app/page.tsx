import Link from "next/link";
import { Suspense } from "react";
import { ArrowRightIcon, LayersIcon, PackageIcon } from "lucide-react";

import { CardFan } from "@/components/home/card-fan";
import { GameMarquee } from "@/components/home/game-marquee";
import { Scribble } from "@/components/home/scribble";
import { MachineCard } from "@/components/machines/machine-card";
import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { FadeIn } from "@/components/motion/fade-in";
import { ProductCarousel } from "@/components/products/product-carousel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getMachineProducts, getMachines } from "@/lib/machines";
import type { Machine } from "@/lib/machines/types";

/** So viele Produkte zeigt das Karussell, danach folgt die Karte „Alle ansehen“. */
const SHOWCASE_LIMIT = 10;

const steps = [
  { title: "Automat finden", text: "Sieh auf der Karte, wo unsere Automaten stehen und wann sie erreichbar sind." },
  { title: "Bestand checken", text: "Schau vorher nach, welche Booster und Boxen gerade in welchem Fach liegen." },
  { title: "Vor Ort ziehen", text: "Bezahlen, Fach wählen, mitnehmen. Direkt am Automaten, ohne Wartezeit." },
];

export default function Home() {
  const machines = getMachines();
  // Erster Automat, dessen Sortiment schon gezeigt wird („geplant“ blendet es aus).
  const showcase = machines.find((machine) => machine.status !== "geplant");

  return (
    <div className="flex flex-col gap-20 pb-20 sm:gap-28">
      <section className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 pt-10 sm:pt-16 md:grid-cols-[1.1fr_1fr]">
        <FadeIn className="flex flex-col gap-6">
          <span className="w-fit rounded-full border bg-card px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">
            Booster · Specials · Zubehör
          </span>
          <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
            Trading Cards aus dem <Scribble>Automaten</Scribble>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Pokémon, One Piece, Yu-Gi-Oh!, Lorcana und mehr. Sieh online nach, was gerade im Automaten liegt, und hol es
            dir vor Ort.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" className="h-11 rounded-full px-5 text-base" nativeButton={false} render={<Link href="/automaten" />}>
              Automaten finden
              <ArrowRightIcon data-icon="inline-end" />
            </Button>
            {showcase ? (
              <Button
                size="lg"
                variant="outline"
                className="h-11 rounded-full bg-card px-5 text-base"
                nativeButton={false}
                render={<Link href="#sortiment" />}
              >
                <LayersIcon data-icon="inline-start" />
                Sortiment ansehen
              </Button>
            ) : null}
          </div>
        </FadeIn>
        <CardFan />
      </section>

      <GameMarquee />

      {showcase ? (
        <section className="mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col gap-6 px-4" id="sortiment" aria-labelledby="sortiment-titel">
          <Suspense fallback={<ShowcaseSkeleton />}>
            <ProductShowcase machine={showcase} />
          </Suspense>
        </section>
      ) : null}

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4" aria-labelledby="so-gehts">
        <Reveal className="flex flex-col gap-2">
          <span className="font-mono text-xs tracking-wide text-brand uppercase">So geht&apos;s</span>
          <h2 id="so-gehts" className="text-3xl font-bold tracking-tight sm:text-4xl">
            In drei Schritten zum Booster
          </h2>
        </Reveal>
        <StaggerList className="grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <StaggerItem key={step.title}>
              <div className="flex h-full flex-col gap-3 rounded-2xl border bg-card p-6">
                <span className="font-heading text-5xl font-extrabold text-brand/90 tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerList>
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4" aria-labelledby="automaten">
        <Reveal className="flex flex-col gap-2">
          <span className="font-mono text-xs tracking-wide text-brand uppercase">Standorte</span>
          <h2 id="automaten" className="text-3xl font-bold tracking-tight sm:text-4xl">
            Unsere Automaten
          </h2>
        </Reveal>
        <StaggerList className="grid gap-4 sm:grid-cols-2">
          {machines.map((machine, index) => (
            <StaggerItem key={machine.slug}>
              <MachineCard machine={machine} index={index} />
            </StaggerItem>
          ))}
          <StaggerItem>
            <Link
              href="/shop"
              className="group flex h-full flex-col justify-between gap-6 rounded-2xl border border-dashed p-5 transition-colors outline-none hover:border-brand/50 hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-accent-foreground uppercase">
                  Bald
                </span>
                <PackageIcon className="size-6 text-muted-foreground transition-transform duration-300 group-hover:-rotate-12 group-hover:text-brand" />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="text-2xl font-bold tracking-tight">Online-Shop</h3>
                <p className="text-sm text-muted-foreground">Bald kannst du auch online bestellen.</p>
              </div>
            </Link>
          </StaggerItem>
        </StaggerList>
      </section>
    </div>
  );
}

async function ProductShowcase({ machine }: { machine: Machine }) {
  const { unavailable, products } = await getMachineProducts(machine);
  const allHref = `/automaten/${machine.slug}#bestand`;

  const header = (
    <div className="flex flex-col gap-2">
      <span className="font-mono text-xs tracking-wide text-brand uppercase">Sortiment</span>
      <h2 id="sortiment-titel" className="text-3xl font-bold tracking-tight sm:text-4xl">
        Was im Automaten liegt
      </h2>
      <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <MachineStatusBadge status={machine.status} />
        <span>{machine.name}</span>
      </div>
    </div>
  );

  if (unavailable || products.length === 0) {
    return (
      <>
        {header}
        <Button size="lg" className="h-11 w-fit rounded-full px-5" nativeButton={false} render={<Link href={allHref} />}>
          Zum Automaten
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </>
    );
  }

  return (
    <>
      <Reveal>
        <ProductCarousel
          machineSlug={machine.slug}
          products={products.slice(0, SHOWCASE_LIMIT)}
          total={products.length}
          header={header}
        />
      </Reveal>
      <Button size="lg" className="h-11 w-fit rounded-full px-5 text-base" nativeButton={false} render={<Link href={allHref} />}>
        Alle {products.length} Produkte ansehen
        <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </>
  );
}

function ShowcaseSkeleton() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-20" />
        <Skeleton className="h-9 w-72" />
      </div>
      <div className="flex gap-4 overflow-hidden">
        {Array.from({ length: 5 }, (_, index) => (
          <Skeleton key={index} className="aspect-4/5 w-[46%] shrink-0 rounded-2xl sm:w-1/3 lg:w-1/5" />
        ))}
      </div>
    </div>
  );
}
