import type { Metadata } from "next";

import { PagePlaceholder } from "@/components/page-placeholder";

export const metadata: Metadata = { title: "Warenkorb" };

export default function Page() {
  return <PagePlaceholder title="Warenkorb" description="Dein Warenkorb ist leer." />;
}
