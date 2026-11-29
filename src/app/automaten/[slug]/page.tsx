import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeftIcon, ClockIcon, MapPinIcon, NavigationIcon, WrenchIcon } from "lucide-react";

import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { OpeningHours } from "@/components/machines/opening-hours";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { ProductBrowser } from "@/components/products/product-browser";
import { Button } from "@/components/ui/button";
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
    description: `${machine.name} in ${machine.address.city}: Standort, Öffnungszeiten und aktueller Bestand an Booster, Displays und mehr.`,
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
      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <MachineStatusBadge status={machine.status} />
            <h1 className="font-heading text-3xl font-bold tracking-tight">{machine.name}</h1>
          </div>
          <div className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <div className="flex flex-col gap-1">
              <span>{formatAddress(machine)}</span>
              {machine.locationHint ? (
                <span className="text-sm text-muted-foreground">{machine.locationHint}</span>
              ) : null}
            </div>
          </div>
          <div className="flex items-start gap-2">
            <ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
            <OpeningHours hours={machine.openingHours} />
          </div>
          <Button
            variant="outline"
            className="w-fit"
            nativeButton={false}
            render={<a href={directionsUrl(machine)} target="_blank" rel="noopener noreferrer" />}
          >
            <NavigationIcon data-icon="inline-start" />
            Route planen
          </Button>
        </div>
        <MachineMapLoader markers={[toMapMarker(machine)]} className="h-64 md:h-full md:min-h-72" />
      </section>

      <section className="flex flex-col gap-4" aria-labelledby="bestand">
        <h2 id="bestand" className="font-heading text-2xl font-semibold tracking-tight">
          Im Automaten
        </h2>
        {machine.status === "geplant" ? (
          <p className="rounded-xl border border-dashed p-10 text-center text-muted-foreground">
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
  const { updatedAt, products } = await getMachineProducts(machine);

  return (
    <>
      {machine.status === "wartung" ? (
        <p className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <WrenchIcon className="size-4 shrink-0" />
          Der Automat wird gerade gewartet. Kauf ist eventuell nicht möglich.
        </p>
      ) : null}
      <p className="-mt-2 text-sm text-muted-foreground">Stand: {formatDateTime(updatedAt)}</p>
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
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }, (_, index) => (
        <Skeleton key={index} className="aspect-3/4 rounded-xl" />
      ))}
    </div>
  );
}
