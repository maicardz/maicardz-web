import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, ClockIcon, MapPinIcon, NavigationIcon } from "lucide-react";

import { OpeningHours } from "@/components/machines/opening-hours";
import { TiltCard } from "@/components/motion/tilt-card";
import { CardBackTile, ProductImage } from "@/components/products/product-image";
import { AssortmentNotice, InventoryUnavailableNotice } from "@/components/products/inventory-notices";
import { StockBadge } from "@/components/products/stock-badge";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime, formatPrice } from "@/lib/format";
import {
  directionsUrl,
  formatAddress,
  getMachine,
  getMachineProduct,
  getMachineProducts,
  getMachines,
} from "@/lib/machines";
import { categoryLabels, gameLabels, languageLabels } from "@/lib/machines/types";

type Props = PageProps<"/automaten/[slug]/[produkt]">;

// Alle Paare auf einmal: Mit Cache Components darf die Liste nicht leer sein,
// ein geplanter Automat ohne Produkte würde den Build sonst abbrechen.
export async function generateStaticParams() {
  const params = await Promise.all(
    getMachines()
      .filter((machine) => machine.status !== "geplant")
      .map(async (machine) => {
        const { products } = await getMachineProducts(machine);
        return products.map((product) => ({ slug: machine.slug, produkt: product.slug }));
      }),
  );
  const flat = params.flat();
  // Ohne Produkte (z. B. leerer Bestand bei Nayax) wird nichts vorgerendert, die Seiten entstehen beim ersten Aufruf.
  return flat.length > 0 ? flat : [{ slug: getMachines()[0].slug, produkt: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, produkt } = await params;
  const machine = getMachine(slug);
  const result = machine ? await getMachineProduct(machine, produkt) : undefined;
  if (!machine || !result?.product) return {};
  return {
    title: `${result.product.name} – ${machine.name}`,
    description: [result.product.name, ...(result.product.details ?? [])].join(" · "),
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </div>
  );
}

async function ProductDetails({ params }: Pick<Props, "params">) {
  const { slug, produkt } = await params;
  const machine = getMachine(slug);
  if (!machine) notFound();
  const result = await getMachineProduct(machine, produkt);
  if (!result) notFound();
  const { product, updatedAt, live } = result;
  if (!product) return <InventoryUnavailableNotice />;

  return (
    <>
      {live ? null : <AssortmentNotice />}
      <Button
        variant="ghost"
        size="sm"
        className="-ml-2 w-fit"
        nativeButton={false}
        render={<Link href={`/automaten/${machine.slug}`} />}
      >
        <ArrowLeftIcon data-icon="inline-start" />
        Zurück zu {machine.name}
      </Button>

      <FadeIn className="grid gap-10 md:grid-cols-[minmax(0,0.9fr)_1fr] md:items-start">
        <TiltCard className="mx-auto w-full max-w-sm rounded-3xl md:sticky md:top-24" max={8}>
          <div className="flex flex-col gap-3 rounded-3xl border bg-card p-3 shadow-xl shadow-brand/5">
            <div className="flex items-baseline justify-between px-2 pt-1">
              <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
                {gameLabels[product.game]}
              </span>
              <span className="font-mono text-xs text-muted-foreground">{categoryLabels[product.category]}</span>
            </div>
            <div className="relative aspect-square overflow-hidden rounded-2xl border bg-paper">
              <ProductImage
                src={product.image}
                alt={product.name}
                sizes="(min-width: 768px) 40vw, 90vw"
                priority
                className="aspect-auto size-full bg-transparent"
              />
            </div>
            <div className="px-2 pb-1 font-heading text-lg leading-tight font-bold">{product.name}</div>
          </div>
        </TiltCard>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="rounded-full font-mono text-[0.6875rem] uppercase">
                {gameLabels[product.game]}
              </Badge>
              <Badge variant="outline" className="rounded-full font-mono text-[0.6875rem] uppercase">
                {categoryLabels[product.category]}
              </Badge>
              {product.language ? (
                <Badge variant="outline" className="rounded-full font-mono text-[0.6875rem] uppercase">
                  {languageLabels[product.language]}
                </Badge>
              ) : null}
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{product.name}</h1>
            {product.priceCents !== undefined || product.stock !== undefined ? (
              <div className="flex flex-wrap items-center gap-4">
                {product.priceCents !== undefined ? (
                  <span className="font-heading text-4xl font-bold text-brand">{formatPrice(product.priceCents)}</span>
                ) : null}
                {product.stock !== undefined ? <StockBadge stock={product.stock} className="text-sm" /> : null}
              </div>
            ) : null}
            {product.slots.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">{product.slots.length === 1 ? "Fach" : "Fächer"}</span>
                {product.slots.map((slot) => (
                  <span
                    key={slot}
                    className="rounded-md border-2 border-foreground px-2 py-0.5 font-mono text-sm font-bold"
                  >
                    {slot}
                  </span>
                ))}
              </div>
            ) : null}
            {live ? <p className="font-mono text-xs text-muted-foreground">Stand: {formatDateTime(updatedAt)}</p> : null}
          </div>

          {product.details?.length ? (
            <ul className="flex flex-col gap-2 leading-relaxed">
              {product.details.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-brand" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          ) : null}

          <Card className="rounded-2xl">
            <CardHeader>
              <CardTitle>Erhältlich im {machine.name}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex items-start gap-2 text-sm">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <span>{formatAddress(machine)}</span>
              </div>
              <div className="flex items-start gap-2">
                <ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                <OpeningHours hours={machine.openingHours} />
              </div>
              <p className="text-sm text-muted-foreground">
                Bezahlt wird direkt am Automaten. Eine Reservierung ist nicht möglich.
              </p>
              <Button
                className="w-fit rounded-full"
                nativeButton={false}
                render={<a href={directionsUrl(machine)} target="_blank" rel="noopener noreferrer" />}
              >
                <NavigationIcon data-icon="inline-start" />
                Route planen
              </Button>
            </CardContent>
          </Card>
        </div>
      </FadeIn>
    </>
  );
}

function ProductSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <Skeleton className="h-7 w-48" />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-xl border bg-paper">
          <CardBackTile loading />
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-9 w-3/4" />
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-24 w-full" />
        </div>
      </div>
    </div>
  );
}
