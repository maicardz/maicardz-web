import Link from "next/link";
import { MapPinIcon, PackageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16">
      <section className="flex flex-col gap-4">
        <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl">
          Trading Cards, rund um die Uhr
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground">
          Booster, Displays und mehr für Pokémon, One Piece, Yu-Gi-Oh!, Lorcana und weitere TCGs.
          Direkt aus unseren Automaten oder bequem online bestellt.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button size="lg" nativeButton={false} render={<Link href="/shop" />}>
            Zum Shop
          </Button>
          <Button size="lg" variant="outline" nativeButton={false} render={<Link href="/automaten" />}>
            Automaten finden
          </Button>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <MapPinIcon className="size-6 text-muted-foreground" />
            <CardTitle>Verkaufsautomaten</CardTitle>
            <CardDescription>
              Finde einen Automaten in deiner Nähe und sieh nach, was gerade drin ist.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="link" className="px-0" nativeButton={false} render={<Link href="/automaten" />}>
              Zu den Automaten
            </Button>
          </CardFooter>
        </Card>
        <Card>
          <CardHeader>
            <PackageIcon className="size-6 text-muted-foreground" />
            <CardTitle>Online-Shop</CardTitle>
            <CardDescription>
              Alles, was gerade in keinem Automaten liegt, kannst du hier bestellen.
            </CardDescription>
          </CardHeader>
          <CardFooter>
            <Button variant="link" className="px-0" nativeButton={false} render={<Link href="/shop" />}>
              Zum Shop
            </Button>
          </CardFooter>
        </Card>
      </section>
    </div>
  );
}
