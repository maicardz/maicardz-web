"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRightIcon, MapPinIcon } from "lucide-react";
import { cn } from "cn";

import { Wordmark } from "@/components/brand";
import { CardBack } from "@/components/card-back";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { OpenNowBadge } from "@/components/machines/open-now-badge";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import type { Machine } from "@/lib/machines/types";
import { siteConfig } from "@/lib/site";

/** Was das Menü über einen Automaten wissen muss (ohne Nayax-ID). */
export type NavMachine = Pick<Machine, "slug" | "name" | "status" | "openingHours"> & { city: string };

// Einträge fliegen nacheinander ein, sobald das Menü offen ist.
const enter = (index: number) => ({
  initial: { opacity: 0, x: 32 },
  animate: { opacity: 1, x: 0 },
  transition: { type: "spring" as const, stiffness: 320, damping: 28, delay: 0.08 + index * 0.06 },
});

/** Navigation für schmale Bildschirme (unter sm): Burger-Button, Menü als Sheet von rechts im Automaten-Look. */
export function MobileNav({ machines }: { machines: NavMachine[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  const items = siteConfig.mainNav;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Menü öffnen"
        className="group flex size-10 flex-col items-end justify-center gap-1.25 rounded-md px-2.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:hidden"
      >
        <span className="h-0.5 w-5 rounded-full bg-foreground" />
        <span className="h-0.5 w-3.5 rounded-full bg-brand transition-all duration-300 group-hover:w-5 motion-reduce:transition-none" />
        <span className="h-0.5 w-2 rounded-full bg-foreground transition-all duration-300 group-hover:w-5 motion-reduce:transition-none" />
      </SheetTrigger>

      <SheetContent side="right" className="w-[min(22rem,90vw)] gap-0 overflow-hidden bg-background">
        <SheetTitle className="sr-only">Menü</SheetTitle>
        {/* Punktraster wie auf der Seite */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] bg-size-[16px_16px] opacity-60"
        />

        <div className="relative flex h-16 shrink-0 items-center border-b px-5">
          <Link href="/" onClick={close} aria-label="maicardz – Startseite" className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
            <Wordmark className="h-7" />
          </Link>
        </div>

        <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto">
          <p className="px-5 pt-6 pb-2 font-mono text-[0.6875rem] tracking-[0.2em] text-muted-foreground uppercase">
            Fach wählen
          </p>
          <nav aria-label="Hauptnavigation" className="px-3">
            <ul className="flex flex-col">
              {items.map((item, index) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <motion.li key={item.href} {...enter(index)}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className="group flex items-center gap-3 rounded-2xl px-2 py-3 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {/* Fachnummern wie am Automaten (Spalte 1: 11, 21, 31 …) */}
                      <span
                        className={cn(
                          "flex h-7 w-10 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-bold tabular-nums transition-colors",
                          active
                            ? "border-brand bg-brand text-brand-foreground"
                            : "bg-card text-muted-foreground group-hover:border-brand group-hover:text-brand",
                        )}
                      >
                        {index + 1}1
                      </span>
                      <span
                        className={cn(
                          "font-heading text-3xl font-extrabold tracking-tight transition-colors",
                          active ? "text-brand" : "group-hover:text-brand",
                        )}
                      >
                        {item.title}
                      </span>
                      {item.soon ? (
                        <span className="-ml-2 self-start rounded-full bg-accent px-1.5 py-px font-mono text-[0.625rem] font-semibold tracking-wide text-accent-foreground uppercase">
                          bald
                        </span>
                      ) : null}
                      {active ? null : (
                        <ArrowRightIcon
                          aria-hidden
                          className="ml-auto size-5 shrink-0 -translate-x-2 text-muted-foreground opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 motion-reduce:transition-none"
                        />
                      )}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          {machines.length > 0 ? (
            <motion.div className="flex flex-col gap-2 px-5 pt-6" {...enter(items.length)}>
              <p className="font-mono text-[0.6875rem] tracking-[0.2em] text-muted-foreground uppercase">
                {machines.length === 1 ? "Unser Automat" : "Unsere Automaten"}
              </p>
              {machines.map((machine) => (
                <Link
                  key={machine.slug}
                  href={`/automaten/${machine.slug}`}
                  onClick={close}
                  className="group flex flex-col gap-2 rounded-2xl border bg-card p-4 transition-colors outline-none hover:border-brand/40 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 font-heading text-lg font-bold tracking-tight">
                      <MapPinIcon className="size-4 shrink-0 text-brand" aria-hidden />
                      {machine.name}
                    </span>
                    <ArrowRightIcon
                      aria-hidden
                      className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                  <span className="text-sm text-muted-foreground">{machine.city}</span>
                  {machine.status === "aktiv" ? <OpenNowBadge hours={machine.openingHours} /> : null}
                </Link>
              ))}
            </motion.div>
          ) : null}

          {/* Zwei Kartenrückseiten lugen unten hervor */}
          <div aria-hidden className="pointer-events-none relative mt-auto h-28 shrink-0">
            <motion.div
              className="absolute -bottom-16 left-[18%] aspect-63/88 w-24"
              initial={{ y: 80, rotate: -4 }}
              animate={{ y: 0, rotate: -14 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.3 }}
            >
              <CardBack className="rounded-lg border-2" />
            </motion.div>
            <motion.div
              className="absolute -bottom-12 left-[42%] aspect-63/88 w-24"
              initial={{ y: 80, rotate: 2 }}
              animate={{ y: 0, rotate: 10 }}
              transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.38 }}
            >
              <CardBack className="rounded-lg border-2" />
            </motion.div>
          </div>
        </div>

        <div className="relative flex shrink-0 flex-col gap-3 border-t bg-background p-4">
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-3 rounded-2xl p-3 transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              siteConfig.giveaway ? "bg-brand text-brand-foreground hover:bg-brand/90" : "border bg-card hover:border-brand/40",
            )}
          >
            <InstagramIcon className="size-5 shrink-0" />
            <span className="flex min-w-0 flex-col">
              <span className="text-sm font-semibold">
                {siteConfig.giveaway ? "Giveaway läuft!" : "Folge uns auf Instagram"}
              </span>
              <span className={cn("truncate text-xs", siteConfig.giveaway ? "opacity-80" : "text-muted-foreground")}>
                @{siteConfig.instagram.handle}
              </span>
            </span>
            <ArrowRightIcon className="ml-auto size-4 shrink-0" aria-hidden />
          </a>
          <div className="flex gap-4 px-1 text-xs text-muted-foreground">
            {siteConfig.legalNav.map((item) => (
              <Link key={item.href} href={item.href} onClick={close} className="rounded-sm outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50">
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
