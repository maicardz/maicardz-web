import { ArrowRightIcon } from "lucide-react";

import { InstagramIcon } from "@/components/icons/instagram-icon";
import { siteConfig } from "@/lib/site";

/** Hinweis auf das laufende Gewinnspiel auf Instagram. Ein-/Ausschalten über `siteConfig.giveaway`. */
export function GiveawayBanner() {
  if (!siteConfig.giveaway) return null;

  return (
    <a
      href={siteConfig.instagram.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block bg-brand text-brand-foreground outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset"
    >
      <span className="mx-auto flex w-full max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center text-sm font-medium">
        <InstagramIcon className="size-4 shrink-0" />
        <span>
          <span className="font-semibold">Giveaway läuft!</span> Jetzt auf Instagram @{siteConfig.instagram.handle}{" "}
          mitmachen
        </span>
        <ArrowRightIcon
          aria-hidden
          className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      </span>
    </a>
  );
}
