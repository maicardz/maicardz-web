import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-6 px-4">
        <Link href="/" className="font-heading text-lg font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="flex items-center gap-1">
          {siteConfig.mainNav.map((item) => (
            <Button key={item.href} variant="ghost" nativeButton={false} render={<Link href={item.href} />}>
              {item.title}
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
