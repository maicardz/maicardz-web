import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Shop" };

export default function Page() {
  return <PagePlaceholder title="Shop" description="Hier findest du bald alle Produkte, die gerade online verfügbar sind." />;
}
