import Link from "next/link";

import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-heading font-semibold">{siteConfig.name}</span>
            <p className="max-w-sm text-sm text-muted-foreground">{siteConfig.description}</p>
          </div>
          <nav aria-label="Shop und Automaten" className="flex gap-4 text-sm">
            {siteConfig.mainNav.map((item) => (
              <Link key={item.href} href={item.href} className="hover:underline">
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
        <Separator />
        <nav aria-label="Rechtliches" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground">
          {siteConfig.legalNav.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-foreground hover:underline">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
