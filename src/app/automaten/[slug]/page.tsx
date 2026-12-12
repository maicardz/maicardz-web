import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, ClockIcon, LayersIcon, MapPinIcon, NavigationIcon, WrenchIcon } from "lucide-react";

import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { OpeningHours } from "@/components/machines/opening-hours";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { ProductBrowser } from "@/components/products/product-browser";
import { AssortmentNotice, InventoryUnavailableNotice } from "@/components/products/inventory-notices";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";
import { ProductCardSkeleton } from "@/components/products/product-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { formatDateTime } from "@/lib/format";
import {
  directionsUrl,
  formatAddress,
  getMachine,
  getMachineProducts,
  getMachines,
  toMapMarker,
} from "@/lib/machines";
import type { Machine } from "@/lib/machines/types";

export async function generateStaticParams() {
  return getMachines().map((machine) => ({ slug: machine.slug }));
}

export async function generateMetadata({ params }: PageProps<"/automaten/[slug]">): Promise<Metadata> {
  const machine = getMachine((await params).slug);
  if (!machine) return {};
  return {
    title: machine.name,
    description: `${machine.name} in ${machine.address.city}: Standort, Öffnungszeiten und Sortiment an Boostern, Specials und Zubehör.`,
  };
}

export default function MachinePage({ params }: PageProps<"/automaten/[slug]">) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10">
      <Button variant="ghost" size="sm" className="-ml-2 w-fit" nativeButton={false} render={<Link href="/automaten" />}>
        <ArrowLeftIcon data-icon="inline-start" />
        Alle Automaten
      </Button>
      <Suspense fallback={<MachineSkeleton />}>
        <MachineDetails params={params} />
      </Suspense>
    </div>
  );
}

async function MachineDetails({ params }: Pick<PageProps<"/automaten/[slug]">, "params">) {
  const machine = getMachine((await params).slug);
  if (!machine) notFound();

  return (
    <>
      <FadeIn className="grid gap-6 md:grid-cols-[1fr_1.15fr]">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <MachineStatusBadge status={machine.status} />
            <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
              Automat · {machine.address.city}
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{machine.name}</h1>
          </div>
          <dl className="flex flex-col gap-4 rounded-2xl border bg-card p-5">
            <div className="flex items-start gap-3">
              <dt className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <MapPinIcon className="size-4" />
                <span className="sr-only">Adresse</span>
              </dt>
              <dd className="flex flex-col gap-1 pt-1">
                <span>{formatAddress(machine)}</span>
                {machine.locationHint ? (
                  <span className="text-sm text-muted-foreground">{machine.locationHint}</span>
                ) : null}
              </dd>
            </div>
            <div className="flex items-start gap-3">
              <dt className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <ClockIcon className="size-4" />
                <span className="sr-only">Öffnungszeiten</span>
              </dt>
              <dd className="pt-1">
                <OpeningHours hours={machine.openingHours} />
              </dd>
            </div>
          </dl>
          <div className="flex flex-wrap gap-3">
            {machine.status === "geplant" ? null : (
              <Button size="lg" className="h-11 rounded-full px-5" nativeButton={false} render={<a href="#bestand" />}>
                <LayersIcon data-icon="inline-start" />
                Sortiment ansehen
              </Button>
            )}
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-full bg-card px-5"
              nativeButton={false}
              render={<a href={directionsUrl(machine)} target="_blank" rel="noopener noreferrer" />}
            >
              <NavigationIcon data-icon="inline-start" />
              Route planen
            </Button>
          </div>
        </div>
        <MachineMapLoader markers={[toMapMarker(machine)]} className="h-72 md:h-full md:min-h-96" />
      </FadeIn>

      <section className="flex scroll-mt-24 flex-col gap-5" id="bestand" aria-labelledby="bestand-titel">
        <div className="flex flex-col gap-2">
          <span className="font-mono text-xs tracking-wide text-brand uppercase">Bestand</span>
          <h2 id="bestand-titel" className="text-3xl font-bold tracking-tight">
            Im Automaten
          </h2>
        </div>
        {machine.status === "geplant" ? (
          <p className="rounded-2xl border border-dashed p-10 text-center text-muted-foreground">
            Dieser Automat ist bald für dich da. Schau demnächst wieder vorbei.
          </p>
        ) : (
          <Suspense fallback={<ProductGridSkeleton />}>
            <MachineInventory machine={machine} />
          </Suspense>
        )}
      </section>
    </>
  );
}

async function MachineInventory({ machine }: { machine: Machine }) {
  const { updatedAt, live, unavailable, products } = await getMachineProducts(machine);

  if (unavailable) return <InventoryUnavailableNotice />;

  return (
    <>
      {live ? null : <AssortmentNotice />}
      {machine.status === "wartung" ? (
        <p className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <WrenchIcon className="size-4 shrink-0" />
          Der Automat wird gerade gewartet. Kauf ist eventuell nicht möglich.
        </p>
      ) : null}
      {live ? <p className="-mt-2 font-mono text-xs text-muted-foreground">Stand: {formatDateTime(updatedAt)}</p> : null}
      <ProductBrowser machineSlug={machine.slug} products={products} />
    </>
  );
}

function MachineSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-9 w-3/4" />
        <Skeleton className="h-5 w-2/3" />
        <Skeleton className="h-16 w-1/2" />
      </div>
      <Skeleton className="h-64 md:h-72" />
    </div>
  );
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" role="status" aria-label="Bestand wird geladen">
      {Array.from({ length: 8 }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
