import Link from "next/link";
import { Suspense } from "react";
import { ArrowRightIcon, LayersIcon } from "lucide-react";

import { CardFan } from "@/components/home/card-fan";
import { GameMarquee } from "@/components/home/game-marquee";
import { Locations } from "@/components/home/locations";
import { Scribble } from "@/components/home/scribble";
import { VendingSteps } from "@/components/home/vending-steps";
import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { Reveal } from "@/components/motion/reveal";
import { FadeIn } from "@/components/motion/fade-in";
import { ProductCarousel } from "@/components/products/product-carousel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getMachineProducts, getMachines } from "@/lib/machines";
import type { Machine } from "@/lib/machines/types";

/** So viele Produkte zeigt das Karussell, danach folgt die Karte „Alle ansehen“. */
const SHOWCASE_LIMIT = 10;

export default function Home() {
  const machines = getMachines();
  // Erster Automat, dessen Sortiment schon gezeigt wird („geplant“ blendet es aus).
  const showcase = machines.find((machine) => machine.status !== "geplant");

  return (
    <div className="flex flex-col gap-20 overflow-x-clip pb-20 sm:gap-28">
      <section className="mx-auto grid w-full max-w-6xl items-center gap-6 px-4 pt-10 sm:pt-16 md:grid-cols-[1.1fr_1fr]">
        <FadeIn className="flex min-w-0 flex-col gap-6">
          <span className="w-fit rounded-full border bg-card px-3 py-1 font-mono text-xs tracking-wide text-muted-foreground uppercase">
            Booster · Specials · Zubehör
          </span>
          <h1 className="text-[clamp(2.5rem,13vw,3rem)] leading-[0.95] font-extrabold tracking-tight sm:text-6xl md:text-5xl lg:text-7xl">
            Sammelkarten aus dem <Scribble>Automaten</Scribble>
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Pokémon, One Piece, Yu-Gi-Oh!, Lorcana und mehr. Schaut online nach, was ihr im Automaten findet, und holt es
            euch vor Ort.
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

      <section
        className="mx-auto grid w-full max-w-6xl gap-8 px-4 lg:grid-cols-[1fr_28rem] lg:items-center lg:gap-16"
        aria-labelledby="so-gehts"
      >
        <Reveal className="flex flex-col gap-5">
          <h2
            id="so-gehts"
            className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-8xl"
          >
            Finden. <br className="hidden lg:block" />
            Checken. <br className="hidden lg:block" />
            <span className="text-brand">Ziehen.</span>
          </h2>
          <p className="max-w-sm text-lg text-muted-foreground">
            Probier&apos;s aus: Tipp eine Fachnummer ein und zieh den Booster aus der Ausgabe.
          </p>
          <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            Fächer zum Testen:
            {["11", "21", "31"].map((code) => (
              <span
                key={code}
                className="rounded-sm bg-brand px-1.5 py-0.5 font-mono text-xs font-bold text-brand-foreground tabular-nums"
              >
                {code}
              </span>
            ))}
          </p>
        </Reveal>
        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <VendingSteps machineSlug={showcase?.slug} />
        </div>
      </section>

      <Locations machines={machines} />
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
        Was ihr im Automaten findet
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
