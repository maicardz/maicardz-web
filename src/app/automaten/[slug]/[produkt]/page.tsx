import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, ClockIcon, MapPinIcon, NavigationIcon } from "lucide-react";

import { OpeningHours } from "@/components/machines/opening-hours";
import { ProductImage } from "@/components/products/product-image";
import { StockBadge } from "@/components/products/stock-badge";
import { Badge } from "@/components/ui/badge";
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
import { categoryLabels, gameLabels } from "@/lib/machines/types";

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
  if (!machine || !result) return {};
  return {
    title: `${result.product.name} – ${machine.name}`,
    description: result.product.description ?? `${result.product.name} im ${machine.name}.`,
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
  const { product, updatedAt } = result;

  return (
    <>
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

      <div className="grid gap-8 md:grid-cols-2">
        <ProductImage
          src={product.image}
          alt={product.name}
          sizes="(min-width: 768px) 50vw, 100vw"
          priority
          className="rounded-xl border"
        />

        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{gameLabels[product.game]}</Badge>
              <Badge variant="outline">{categoryLabels[product.category]}</Badge>
            </div>
            <h1 className="font-heading text-3xl font-bold tracking-tight">{product.name}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-2xl font-semibold">{formatPrice(product.priceCents)}</span>
              <StockBadge stock={product.stock} />
            </div>
            <p className="text-sm text-muted-foreground">
              {product.slots.length === 1 ? "Fach" : "Fächer"} {product.slots.join(", ")} · Stand:{" "}
              {formatDateTime(updatedAt)}
            </p>
          </div>

          {product.description ? <p className="leading-relaxed">{product.description}</p> : null}

          <Card>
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
                variant="outline"
                className="w-fit"
                nativeButton={false}
                render={<a href={directionsUrl(machine)} target="_blank" rel="noopener noreferrer" />}
              >
                <NavigationIcon data-icon="inline-start" />
                Route planen
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}

function ProductSkeleton() {
  return (
    <div className="flex flex-col gap-8">
      <Skeleton className="h-7 w-48" />
      <div className="grid gap-8 md:grid-cols-2">
        <Skeleton className="aspect-square rounded-xl" />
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
