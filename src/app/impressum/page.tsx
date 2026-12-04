import type { Metadata } from "next";

import { BrandName } from "@/components/brand";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Impressum" };

export default function Page() {
  return (
    <LegalPage title="Impressum" subtitle="Angaben gemäß § 5 DDG">
      <LegalSection title="Anbieter">
        <p>
          <BrandName className="font-semibold" />
          <br />
          Inhaber: Christopher Mai
          <br />
          <span className="text-muted-foreground">Anschrift auf Anfrage, da Privatadresse</span>
        </p>
      </LegalSection>

      <LegalSection title="Kontakt">
        <p>
          E-Mail: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        </p>
      </LegalSection>

      <LegalSection title="Rechtsform">
        <p>Einzelunternehmen</p>
      </LegalSection>
    </LegalPage>
  );
}
