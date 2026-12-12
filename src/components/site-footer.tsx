import Link from "next/link";

import { BrandName, Wordmark } from "@/components/brand";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { getMachines } from "@/lib/machines";
import { siteConfig } from "@/lib/site";

function FooterHeading({ children }: { children: React.ReactNode }) {
  return <h2 className="font-mono text-xs font-normal tracking-wide text-muted-foreground uppercase">{children}</h2>;
}

export function SiteFooter() {
  const machines = getMachines();

  return (
    <footer className="mt-auto border-t bg-card/50">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 pt-12 pb-8 md:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-4 md:order-1 md:col-span-4">
          <Wordmark className="h-10 self-start" />
          <p className="max-w-xs text-sm text-pretty text-muted-foreground">{siteConfig.description}</p>
        </div>

        <nav aria-labelledby="footer-seiten" className="flex flex-col gap-3 md:order-2 md:col-span-2">
          <FooterHeading>
            <span id="footer-seiten">Seiten</span>
          </FooterHeading>
          <ul className="flex flex-col gap-2 text-sm">
            {siteConfig.mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="font-medium transition-colors hover:text-brand">
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 md:order-4 md:col-span-3">
          <FooterHeading>Folgen</FooterHeading>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-2.5 text-sm font-medium outline-none focus-visible:rounded-md focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <span className="flex size-8 items-center justify-center rounded-full bg-foreground text-background transition-colors group-hover:bg-brand group-hover:text-brand-foreground">
              <InstagramIcon className="size-4 transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110" />
            </span>
            <span className="transition-colors group-hover:text-brand">
              <span className="sr-only">Instagram: </span>@{siteConfig.instagram.handle}
            </span>
          </a>
        </div>

        <div className="col-span-2 flex flex-col gap-3 md:order-3 md:col-span-3">
          <FooterHeading>Automaten</FooterHeading>
          <ul className="flex flex-col gap-3 text-sm">
            {machines.map((machine) => (
              <li key={machine.slug}>
                <Link href={`/automaten/${machine.slug}`} className="group flex flex-col gap-0.5">
                  <span className="font-medium transition-colors group-hover:text-brand">{machine.name}</span>
                  <span className="text-muted-foreground">
                    {machine.address.street}, {machine.address.postalCode} {machine.address.city}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t pt-6 text-sm text-muted-foreground md:order-5 md:col-span-12">
          <span>
            © <BrandName />
          </span>
          <nav aria-label="Rechtliches" className="flex gap-5">
            {siteConfig.legalNav.map((item) => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                {item.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
