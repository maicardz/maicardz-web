import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { BrandName } from "@/components/brand";
import { CardFan } from "@/components/home/card-fan";
import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Shop",
  description: "Der maicardz Online-Shop kommt bald. Bis dahin findest du unsere Produkte im Automaten.",
};

export default function ShopPage() {
  return (
    <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-8 px-4 py-16 md:grid-cols-2">
      <FadeIn className="flex flex-col items-start gap-6">
        <span className="rounded-full bg-accent px-3 py-1 font-mono text-xs font-semibold tracking-wide text-accent-foreground uppercase">
          Bald verfügbar
        </span>
        <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl">
          Der Online-Shop wird gerade gemischt.
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Bald kannst du Booster, Specials und Zubehör auch online bei <BrandName className="font-semibold" />{" "}
          bestellen. Bis dahin findest du unsere Produkte in den Automaten.
        </p>
        <Button size="lg" className="h-11 rounded-full px-5 text-base" nativeButton={false} render={<Link href="/automaten" />}>
          Zu den Automaten
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </FadeIn>
      <CardFan />
    </div>
  );
}
