import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Automaten" };

export default function Page() {
  return <PagePlaceholder title="Automaten" description="Hier findest du bald alle Automaten mit Karte, Öffnungszeiten und aktuellem Bestand." />;
}
