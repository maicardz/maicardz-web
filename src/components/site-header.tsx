import Link from "next/link";

import { Wordmark } from "@/components/brand";
import { MainNav } from "@/components/main-nav";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { getMachines } from "@/lib/machines";

export function SiteHeader() {
  // Nur was das Menü anzeigt, ohne Nayax-ID.
  const machines = getMachines().map(({ slug, name, status, openingHours, address }) => ({
    slug,
    name,
    status,
    openingHours,
    city: address.city,
  }));

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/65">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          aria-label="maicardz – Startseite"
          className="shrink-0 rounded-md transition-transform outline-none hover:-rotate-2 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Wordmark className="h-7 sm:h-9" />
        </Link>
        <div className="flex items-center sm:gap-1">
          <MainNav />
          <ThemeToggle />
          <MobileNav machines={machines} />
        </div>
      </div>
    </header>
  );
}
