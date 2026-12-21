import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowLeftIcon,
  BanknoteIcon,
  CreditCardIcon,
  LayersIcon,
  NavigationIcon,
  SmartphoneIcon,
  WrenchIcon,
} from "lucide-react";

import { automatNumber } from "@/components/home/locations";
import { MachineDirections } from "@/components/machines/machine-directions";
import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { OpenNowBadge } from "@/components/machines/open-now-badge";
import { OpeningHours } from "@/components/machines/opening-hours";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { ProductBrowser } from "@/components/products/product-browser";
import { InventoryUnavailableNotice } from "@/components/products/inventory-notices";
import { FadeIn } from "@/components/motion/fade-in";
import { ScrollToHash } from "@/components/scroll-to-hash";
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
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-10 sm:gap-12">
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
  const index = getMachines().indexOf(machine);
  const [firstWords, lastWord] = splitLastWord(machine.name);

  return (
    <>
      <FadeIn className="flex flex-col gap-5">
        <span className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          {automatNumber(index)} · {machine.address.city}
        </span>
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight wrap-break-word sm:text-7xl">
          {firstWords}
          <span className="text-brand">{lastWord}.</span>
        </h1>
        <div className="flex flex-wrap items-center gap-2">
          <MachineStatusBadge status={machine.status} />
          {machine.status === "aktiv" ? <OpenNowBadge hours={machine.openingHours} /> : null}
        </div>
      </FadeIn>

      <FadeIn delay="short" className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
        <FactSheet machine={machine} number={automatNumber(index)} />
        <div className="relative">
          <MachineMapLoader markers={[toMapMarker(machine)]} className="h-72 rounded-3xl sm:h-96 lg:h-full lg:min-h-96" />
          <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border bg-card/90 px-2.5 py-1 font-mono text-[0.6875rem] text-muted-foreground tabular-nums shadow-sm backdrop-blur-sm">
            {machine.coordinates.lat.toFixed(4)}° N · {machine.coordinates.lng.toFixed(4)}° E
          </span>
        </div>
      </FadeIn>

      {machine.directions ? <MachineDirections directions={machine.directions} /> : null}

      {machine.status === "geplant" ? null : (
        <Suspense fallback={<StatsSkeleton />}>
          <MachineStats machine={machine} />
        </Suspense>
      )}

      <section className="flex scroll-mt-24 flex-col gap-6" id="bestand" aria-labelledby="bestand-titel">
        <h2 id="bestand-titel" className="text-4xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
          Im <span className="text-brand">Automaten.</span>
        </h2>
        {machine.status === "geplant" ? (
          <p className="rounded-3xl border-2 border-dashed p-10 text-center text-muted-foreground">
            Dieser Automat ist bald für dich da. Schau demnächst wieder vorbei.
          </p>
        ) : (
          <Suspense fallback={<ProductGridSkeleton />}>
            <MachineInventory machine={machine} />
          </Suspense>
        )}
      </section>
      <ScrollToHash />
    </>
  );
}

/** „Globus Losheim“ → ["Globus ", "Losheim"], damit das letzte Wort in Markenrot stehen kann. */
function splitLastWord(name: string): [string, string] {
  const cut = name.lastIndexOf(" ");
  return cut === -1 ? ["", name] : [name.slice(0, cut + 1), name.slice(cut + 1)];
}

const paymentMethods = [
  { label: "Bargeld", icon: BanknoteIcon },
  { label: "Karte", icon: CreditCardIcon },
  { label: "Handy", icon: SmartphoneIcon },
];

/** Steckbrief des Automaten wie die Rückseite einer Sammelkarte: Etiketten links, Werte rechts. */
function FactSheet({ machine, number }: { machine: Machine; number: string }) {
  return (
    <div className="flex flex-col rounded-3xl border bg-card">
      <div className="flex items-center justify-between gap-4 border-b px-5 py-3 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase sm:px-6">
        <span>Steckbrief</span>
        <span>{number}</span>
      </div>
      <dl className="flex flex-col divide-y">
        <FactRow label="Adresse">
          <span>{formatAddress(machine)}</span>
          {machine.locationHint ? (
            <span className="text-sm text-muted-foreground">{machine.locationHint}</span>
          ) : null}
          {machine.directions ? (
            <a href="#weg" className="w-fit text-sm font-medium text-brand underline-offset-4 hover:underline">
              Wegbeschreibung ansehen
            </a>
          ) : null}
          {machine.googleMapsUrl ? (
            <a
              href={machine.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-fit text-sm font-medium text-brand underline-offset-4 hover:underline"
            >
              Auf Google Maps ansehen ↗
            </a>
          ) : null}
        </FactRow>
        <FactRow label="Geöffnet">
          <OpeningHours hours={machine.openingHours} />
        </FactRow>
        <FactRow label="Bezahlen">
          <ul className="flex flex-wrap gap-1.5">
            {paymentMethods.map(({ label, icon: Icon }) => (
              <li key={label} className="flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-1 text-sm text-accent-foreground">
                <Icon className="size-3.5" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </FactRow>
      </dl>
      <div className="mt-auto flex flex-wrap gap-3 border-t p-5 sm:px-6">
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
  );
}

function FactRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 px-5 py-4 sm:grid-cols-[6.5rem_1fr] sm:gap-4 sm:px-6">
      <dt className="pt-0.5 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="flex flex-col gap-1">{children}</dd>
    </div>
  );
}

/** Kennzahlen aus dem Bestand. Der Bestand ist gecacht, der zweite Abruf in MachineInventory kostet nichts. */
async function MachineStats({ machine }: { machine: Machine }) {
  const { live, unavailable, products } = await getMachineProducts(machine);
  if (unavailable || products.length === 0) return null;

  const inStock = products.filter((product) => product.stock === undefined || product.stock > 0);
  const games = new Set(products.map((product) => product.game).filter((game) => game !== "sonstiges"));
  const pieces = inStock.reduce((sum, product) => sum + (product.stock ?? 0), 0);

  const stats = [
    { value: String(inStock.length), label: live ? "Produkte verfügbar" : "Produkte im Sortiment" },
    { value: String(games.size), label: games.size === 1 ? "Sammelkartenspiel" : "Sammelkartenspiele" },
    live && pieces > 0 ? { value: String(pieces), label: "Stück auf Lager" } : null,
  ].filter((stat) => stat !== null);

  return (
    <FadeIn delay="long">
      <dl className="grid grid-cols-2 overflow-hidden rounded-3xl border bg-card sm:auto-cols-fr sm:grid-flow-col sm:grid-cols-none">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-1 border-b border-l p-5 -ml-px -mb-px sm:p-6">
            <dt className="font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">{stat.label}</dt>
            <dd className="font-heading text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </FadeIn>
  );
}

async function MachineInventory({ machine }: { machine: Machine }) {
  const { updatedAt, live, unavailable, products } = await getMachineProducts(machine);

  if (unavailable) return <InventoryUnavailableNotice />;

  return (
    <>
      {live ? (
        <p className="-mt-2 inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-live rounded-full bg-emerald-500 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-emerald-500" />
          </span>
          Live · Stand {formatDateTime(updatedAt)}
        </p>
      ) : null}
      {machine.status === "wartung" ? (
        <p className="flex items-center gap-2 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          <WrenchIcon className="size-4 shrink-0" />
          Der Automat wird gerade gewartet. Kauf ist eventuell nicht möglich.
        </p>
      ) : null}
      <ProductBrowser machineSlug={machine.slug} products={products} />
    </>
  );
}

function MachineSkeleton() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col gap-5">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-14 w-3/4 sm:h-20" />
        <Skeleton className="h-6 w-28 rounded-full" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_1.25fr]">
        <Skeleton className="h-80 rounded-3xl" />
        <Skeleton className="h-72 rounded-3xl sm:h-96" />
      </div>
    </div>
  );
}

function StatsSkeleton() {
  return <Skeleton className="h-48 rounded-3xl sm:h-28" />;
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
