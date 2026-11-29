import Link from "next/link";

import { Wordmark } from "@/components/brand";
import { MainNav } from "@/components/main-nav";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/65">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          aria-label="maicardz – Startseite"
          className="shrink-0 rounded-md transition-transform outline-none hover:-rotate-2 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <Wordmark priority className="h-7 sm:h-9" />
        </Link>
        <div className="flex items-center sm:gap-1">
          <MainNav />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
