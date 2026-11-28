import Link from "next/link";
import { ShoppingCartIcon } from "lucide-react";

import { MobileNav } from "@/components/mobile-nav";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-4">
        <MobileNav />
        <Link href="/" className="font-heading text-lg font-semibold tracking-tight">
          {siteConfig.name}
        </Link>
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 md:flex">
          {siteConfig.mainNav.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              nativeButton={false}
              render={<Link href={item.href} />}
            >
              {item.title}
            </Button>
          ))}
        </nav>
        <div className="ml-auto">
          <Button
            variant="ghost"
            size="icon"
            nativeButton={false}
            render={<Link href="/warenkorb" aria-label="Warenkorb" />}
          >
            <ShoppingCartIcon />
          </Button>
        </div>
      </div>
    </header>
  );
}
