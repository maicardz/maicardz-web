import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon, ClockIcon, LayersIcon, MapPinIcon, NavigationIcon } from "lucide-react";
import { cn } from "cn";

import { BrandName } from "@/components/brand";
import { CardBack } from "@/components/card-back";
import { MiniMap } from "@/components/home/mini-map";
import { MachineStatusBadge } from "@/components/machines/machine-status-badge";
import { OpenNowBadge } from "@/components/machines/open-now-badge";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { directionsUrl, formatAddress } from "@/lib/machines";
import type { Machine } from "@/lib/machines/types";

export const automatNumber = (index: number) => `Automat ${String(index + 1).padStart(2, "0")}`;

/** Startseite: Standorte mit Karte und Live-Öffnungsstatus, daneben der Online-Shop. */
export function Locations({ machines }: { machines: Machine[] }) {
  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4" aria-labelledby="automaten">
      <Reveal className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="automaten" className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
          Komm <span className="text-brand">vorbei.</span>
        </h2>
        <p className="max-w-sm text-muted-foreground sm:text-right">
          Hier stehen unsere Automaten. Weitere Standorte folgen.
        </p>
      </Reveal>

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <div className="flex flex-col gap-4">
          {machines.map((machine, index) => (
            <Reveal key={machine.slug} delay={index * 0.08} className="h-full">
              <MachineSpotlight machine={machine} index={index} />
            </Reveal>
          ))}
        </div>
        <div className="flex flex-col gap-4">
          <Reveal delay={0.1} className="flex-1">
            <ShopTeaser />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function MachineSpotlight({
  machine,
  index,
  media = "map",
}: {
  machine: Machine;
  index: number;
  /** Mini-Karte oben (Startseite) oder Foto vom Automaten an der Seite (wenn die Seite schon eine echte Karte zeigt). */
  media?: "map" | "photo";
}) {
  const href = `/automaten/${machine.slug}`;
  const photo = media === "photo" ? machine.photo : undefined;
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-3xl border bg-card transition-shadow duration-300 hover:shadow-xl hover:shadow-brand/10",
        photo && "sm:flex-row",
      )}
    >
      {photo ? (
        <Link
          href={href}
          aria-label={`${machine.name} ansehen`}
          className="relative block aspect-4/3 shrink-0 overflow-hidden border-b bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:aspect-auto sm:w-2/5 sm:border-r sm:border-b-0"
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(min-width: 1024px) 14rem, (min-width: 640px) 40vw, 100vw"
            className="object-cover object-[50%_40%] transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <span className="absolute bottom-3 left-3 rounded-full border bg-card/90 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase shadow-sm backdrop-blur-sm">
            Vor Ort
          </span>
        </Link>
      ) : null}
      {media === "map" ? (
        <Link
          href={href}
          aria-label={`${machine.name} ansehen`}
          className="block border-b outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
        >
          <MiniMap label={machine.name} lat={machine.coordinates.lat} lng={machine.coordinates.lng} />
        </Link>
      ) : null}

      <div className="flex flex-1 flex-col gap-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <MachineStatusBadge status={machine.status} />
          {machine.status === "aktiv" ? <OpenNowBadge hours={machine.openingHours} /> : null}
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs text-muted-foreground">{automatNumber(index)}</span>
          <h3 className={cn("text-3xl font-extrabold tracking-tight sm:text-4xl", photo && "lg:text-5xl")}>
            <Link href={href} className="outline-none hover:text-brand focus-visible:underline">
              {machine.name}
            </Link>
          </h3>
        </div>

        <dl className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <div>
            <dt className="sr-only">Adresse</dt>
            <dd className="flex items-start gap-2">
              <MapPinIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span className="flex flex-col gap-0.5">
                {formatAddress(machine)}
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
              </span>
            </dd>
          </div>
          <div>
            <dt className="sr-only">Öffnungszeiten</dt>
            <dd className="flex items-start gap-2">
              <ClockIcon className="mt-0.5 size-4 shrink-0" aria-hidden />
              {machine.openingHours.map((entry) => `${entry.days} ${entry.hours}`).join(" · ")}
            </dd>
          </div>
          {machine.locationHint ? (
            <div className="mt-2 flex flex-col gap-0.5 rounded-xl border border-brand/20 bg-brand/5 px-3 py-2.5">
              <dt className="font-mono text-[0.6875rem] tracking-wide text-brand uppercase">Wo genau?</dt>
              <dd className="text-foreground">{machine.locationHint}</dd>
            </div>
          ) : null}
        </dl>

        <div className="mt-auto flex flex-wrap gap-3 border-t pt-5">
          {machine.status === "geplant" ? null : (
            <Button
              size="lg"
              className="h-11 rounded-full px-5"
              nativeButton={false}
              render={<Link href={`${href}#bestand`} />}
            >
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
    </article>
  );
}

/** Online-Shop als versiegelte Booster-Box; beim Hover hebt sich der Deckel und Karten lugen heraus. */
function ShopTeaser() {
  return (
    <Link
      href="/shop"
      className="group relative flex h-full min-h-72 flex-col justify-between gap-6 overflow-hidden rounded-3xl border bg-card p-5 transition-all duration-300 outline-none hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10 focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="rounded-full bg-accent px-2.5 py-1 font-mono text-[0.6875rem] font-semibold tracking-wide text-accent-foreground uppercase">
          Bald
        </span>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-foreground">
          <ArrowUpRightIcon className="size-4 transition-transform duration-300 group-hover:rotate-45" />
        </span>
      </div>

      <SealedBox />

      <div className="flex flex-col gap-1">
        <h3 className="text-2xl font-bold tracking-tight">Online-Shop</h3>
        <p className="text-sm text-muted-foreground">Bald kannst du auch online bestellen.</p>
      </div>
    </Link>
  );
}

function SealedBox() {
  const motionClasses = "transition-transform duration-500 ease-out motion-reduce:transition-none";
  return (
    <div aria-hidden className="relative mx-auto h-36 w-32">
      {/* Karten in der Box, kommen beim Hover heraus */}
      <div
        className={`absolute top-6 left-4 aspect-63/88 w-14 -rotate-6 group-hover:-translate-y-16 group-hover:-rotate-12 motion-reduce:group-hover:translate-y-0 ${motionClasses}`}
      >
        <CardBack className="rounded-md border-2 shadow-md" />
      </div>
      <div
        className={`absolute top-6 right-4 aspect-63/88 w-14 rotate-6 delay-75 group-hover:-translate-y-18 group-hover:rotate-12 motion-reduce:group-hover:translate-y-0 ${motionClasses}`}
      >
        <CardBack className="rounded-md border-2 shadow-md" />
      </div>

      {/* Box */}
      <div className="absolute inset-x-0 bottom-0 flex h-28 flex-col items-center justify-center gap-1 rounded-b-xl bg-brand shadow-xl shadow-brand/20">
        <span className="rounded-md bg-paper px-2.5 py-1 text-center shadow-sm">
          <BrandName className="block font-heading text-sm font-extrabold text-foreground" />
          <span className="block font-mono text-[0.5625rem] tracking-[0.2em] text-muted-foreground uppercase">
            Online-Shop
          </span>
        </span>
      </div>
      {/* Deckel */}
      <div
        className={`absolute -inset-x-1 bottom-28 h-5 rounded-t-lg bg-brand brightness-90 group-hover:-translate-y-10 group-hover:-rotate-12 motion-reduce:group-hover:translate-y-0 motion-reduce:group-hover:rotate-0 ${motionClasses}`}
      />
      {/* Siegel */}
      <span className="absolute -right-3 bottom-4 rotate-12 rounded-md border-2 border-brand bg-card px-1.5 py-0.5 font-mono text-[0.625rem] font-bold tracking-widest text-brand uppercase shadow-sm">
        Bald
      </span>
    </div>
  );
}
