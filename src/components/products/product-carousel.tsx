"use client";

import Link from "next/link";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "lucide-react";

import { ProductCard } from "@/components/products/product-card";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, useCarousel } from "@/components/ui/carousel";
import type { MachineProduct } from "@/lib/machines/types";

type ProductCarouselProps = {
  machineSlug: string;
  products: MachineProduct[];
  /** Gesamtzahl im Automaten, für die Karte „Alle ansehen“ am Ende. */
  total: number;
  /** Überschrift links neben den Pfeilen. */
  header?: React.ReactNode;
};

/** Produkte eines Automaten als wischbares Karussell, am Ende geht es zur vollen Bestandsliste. */
export function ProductCarousel({ machineSlug, products, total, header }: ProductCarouselProps) {
  const allHref = `/automaten/${machineSlug}#bestand`;

  return (
    <Carousel opts={{ align: "start", dragFree: true }} aria-label="Produkte im Automaten" className="flex flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        {header ?? <span />}
        <CarouselControls />
      </div>
      <CarouselContent className="py-2">
        {products.map((product) => (
          <CarouselItem key={product.code} className="basis-[46%] sm:basis-1/3 lg:basis-1/5">
            <ProductCard product={product} href={`/automaten/${machineSlug}/${product.slug}`} />
          </CarouselItem>
        ))}
        <CarouselItem className="basis-[46%] sm:basis-1/3 lg:basis-1/5">
          <Link
            href={allHref}
            className="group flex h-full min-h-64 flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed p-4 text-center transition-colors outline-none hover:border-brand/60 hover:bg-card focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-brand text-brand-foreground transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0">
              <ArrowRightIcon className="size-5" />
            </span>
            <span className="flex flex-col gap-1">
              <span className="font-heading text-lg leading-tight font-bold">Alle {total} Produkte</span>
              <span className="text-sm text-muted-foreground">mit Suche und Filter</span>
            </span>
          </Link>
        </CarouselItem>
      </CarouselContent>
    </Carousel>
  );
}

/** Pfeile oberhalb statt seitlich, damit auf schmalen Bildschirmen nichts überläuft. */
function CarouselControls() {
  const { scrollPrev, scrollNext, canScrollPrev, canScrollNext } = useCarousel();

  return (
    <div className="hidden shrink-0 gap-2 sm:flex">
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-card"
        onClick={scrollPrev}
        disabled={!canScrollPrev}
      >
        <ChevronLeftIcon />
        <span className="sr-only">Zurück</span>
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="rounded-full bg-card"
        onClick={scrollNext}
        disabled={!canScrollNext}
      >
        <ChevronRightIcon />
        <span className="sr-only">Weiter</span>
      </Button>
    </div>
  );
}
