import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-4 px-4 py-24">
      <h1 className="font-heading text-3xl font-bold tracking-tight">Seite nicht gefunden</h1>
      <p className="text-muted-foreground">
        Diese Seite gibt es nicht (mehr). Vielleicht ist das Produkt nicht mehr im Automaten.
      </p>
      <Button nativeButton={false} render={<Link href="/automaten" />}>
        Zu den Automaten
      </Button>
    </div>
  );
}
