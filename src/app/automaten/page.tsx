import type { Metadata } from "next";
import { ArrowUpRightIcon, BanknoteIcon } from "lucide-react";

import { MachineSpotlight } from "@/components/home/locations";
import { MachineMapLoader } from "@/components/map/machine-map-loader";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { FadeIn } from "@/components/motion/fade-in";
import { Reveal, StaggerItem, StaggerList } from "@/components/motion/reveal";
import { getMachines, toMapMarker } from "@/lib/machines";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Automaten",
  description: "Alle maicardz-Automaten auf der Karte, mit Öffnungszeiten und Sortiment.",
};

const goodToKnow = [
  {
    icon: BanknoteIcon,
    title: "Bezahl, wie du willst",
    text: "Bargeld, Karte oder Handy: Der Automat nimmt alles.",
  },
];

export default function MachinesPage() {
  const machines = getMachines();

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:py-16">
      <FadeIn className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-7xl">
          Finde deinen
          <br />
          <span className="text-brand">Automaten.</span>
        </h1>
        <p className="max-w-sm text-muted-foreground sm:text-right">
          Wo die Automaten stehen, wann sie offen haben und was es dort gibt.
        </p>
      </FadeIn>

      <div className="flex flex-col gap-4">
        {machines.map((machine, index) => (
          <FadeIn key={machine.slug} delay="short">
            <MachineSpotlight machine={machine} index={index} media="photo" />
          </FadeIn>
        ))}
      </div>

      <FadeIn delay="short" className="relative">
        <MachineMapLoader markers={machines.map(toMapMarker)} className="h-72 rounded-3xl shadow-xl shadow-brand/5 sm:h-96" />
        <span className="pointer-events-none absolute top-3 right-3 z-10 rounded-full border bg-card/90 px-2.5 py-1 font-mono text-[0.6875rem] tracking-wide text-muted-foreground uppercase shadow-sm backdrop-blur-sm">
          Karte · {machines.length} {machines.length === 1 ? "Standort" : "Standorte"}
        </span>
      </FadeIn>

      <section aria-labelledby="gut-zu-wissen" className="flex flex-col gap-5">
        <Reveal>
          <h2 id="gut-zu-wissen" className="text-3xl leading-[0.95] font-extrabold tracking-tight sm:text-4xl">
            Gut zu <span className="text-brand">wissen.</span>
          </h2>
        </Reveal>
        <StaggerList className="grid gap-4 sm:grid-cols-2">
          {goodToKnow.map(({ icon: Icon, title, text }, index) => (
            <StaggerItem key={title} className="h-full">
              <div className="flex h-full flex-col gap-4 rounded-3xl border bg-card p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">{index + 1}1</span>
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="font-heading text-xl font-bold tracking-tight">{title}</h3>
                  <p className="text-sm text-muted-foreground">{text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
          <StaggerItem className="h-full">
            {/* Spruch vom Automaten: „Folge uns & teile deine Hits!“ */}
            <a
              href={siteConfig.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-4 rounded-3xl bg-brand p-5 text-brand-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-full bg-brand-foreground/15">
                  <InstagramIcon className="size-5" />
                </span>
                <ArrowUpRightIcon
                  aria-hidden
                  className="size-5 transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="font-heading text-xl font-bold tracking-tight">Teile deine Hits!</h3>
                <p className="text-sm opacity-85">Folge uns auf Instagram @{siteConfig.instagram.handle} und zeig, was du gezogen hast.</p>
              </div>
            </a>
          </StaggerItem>
        </StaggerList>
      </section>
    </div>
  );
}
