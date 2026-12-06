import type { Metadata } from "next";
import Link from "next/link";

import { BrandName } from "@/components/brand";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Datenschutz" };

// Bei jeder Änderung an Hosting, Karte, Analytics oder Kontaktwegen diese Seite und das Datum anpassen.
const lastUpdated = "Dezember 2026";

export default function Page() {
  const mail = <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>;

  return (
    <LegalPage title="Datenschutzerklärung" subtitle={`Stand: ${lastUpdated}`}>
      <LegalSection title="1. Verantwortlicher">
        <p>
          Verantwortlich für die Datenverarbeitung auf dieser Website ist:
          <br />
          <BrandName className="font-semibold" />, Inhaber Christopher Mai
          <br />
          E-Mail: {mail}
          <br />
          Weitere Angaben im <Link href="/impressum">Impressum</Link>.
        </p>
      </LegalSection>

      <LegalSection title="2. Das Wichtigste in Kürze">
        <ul>
          <li>Diese Website setzt keine Cookies und verwendet kein Tracking und keine Werbung.</li>
          <li>Es gibt keine Benutzerkonten. Daten gibst du nur ein, wenn du unser Kontaktformular nutzt.</li>
          <li>
            Personenbezogene Daten fallen nur beim Aufruf der Seite (technisch notwendig), beim Laden der Karte und
            wenn du uns über das Kontaktformular oder per E-Mail schreibst an.
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="3. Hosting und Server-Logfiles">
        <p>
          Diese Website wird bei Netlify, Inc., San Francisco, USA, gehostet. Beim Aufruf der Seite verarbeitet Netlify
          automatisch Daten, die dein Browser übermittelt, insbesondere IP-Adresse, Datum und Uhrzeit des Abrufs,
          aufgerufene Adresse, Referrer, Browser und Betriebssystem. Diese Daten sind nötig, um die Website
          auszuliefern, ihre Sicherheit zu gewährleisten und Angriffe abzuwehren. Sie werden nicht mit anderen Daten
          zusammengeführt und nach kurzer Zeit gelöscht.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in der sicheren und
          zuverlässigen Bereitstellung der Website. Mit Netlify besteht ein Vertrag zur Auftragsverarbeitung nach Art.
          28 DSGVO. Da Netlify seinen Sitz in den USA hat, können Daten dorthin übermittelt werden. Die Übermittlung
          erfolgt auf Grundlage des EU-US Data Privacy Framework bzw. der Standardvertragsklauseln der
          EU-Kommission (Art. 45, 46 DSGVO).
        </p>
      </LegalSection>

      <LegalSection title="4. Karte (OpenStreetMap)">
        <p>
          Auf den Seiten unserer Automaten zeigen wir eine Karte mit dem Standort. Die Kartenbilder werden direkt von
          den Servern der OpenStreetMap Foundation, St John’s Innovation Centre, Cowley Road, Cambridge, CB4 0WS,
          Großbritannien, geladen. Dabei wird deine IP-Adresse sowie die Adresse der aufrufenden Seite an die
          OpenStreetMap Foundation übermittelt. Für Großbritannien besteht ein Angemessenheitsbeschluss der
          EU-Kommission.
        </p>
        <p>
          Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Unser berechtigtes Interesse liegt in einer anschaulichen
          Darstellung, wo sich unsere Automaten befinden. Mehr dazu in der{" "}
          <a href="https://osmfoundation.org/wiki/Privacy_Policy" target="_blank" rel="noopener noreferrer">
            Datenschutzerklärung der OpenStreetMap Foundation
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="5. Links zu Google Maps und Instagram">
        <p>
          Der Button „Route planen“ und der Link zu unserem Instagram-Profil sind einfache Links. Es werden keine
          Inhalte von Google oder Instagram auf dieser Website eingebunden, und es werden keine Daten übertragen,
          solange du die Links nicht anklickst. Erst nach dem Klick gelten die Datenschutzbestimmungen von Google bzw.
          Meta.
        </p>
      </LegalSection>

      <LegalSection title="6. Speicherung im Browser">
        <p>
          Wenn du zwischen hellem und dunklem Design umschaltest, wird deine Wahl im lokalen Speicher (Local Storage)
          deines Browsers abgelegt, damit sie beim nächsten Besuch erhalten bleibt. Diese Information verlässt dein
          Gerät nicht und wird nicht an uns übertragen. Die Speicherung ist für diese von dir gewünschte Funktion
          unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG). Du kannst sie jederzeit über die Einstellungen deines
          Browsers löschen.
        </p>
      </LegalSection>

      <LegalSection title="7. Schriftarten">
        <p>
          Die verwendeten Schriftarten sind auf unserem Server gespeichert und werden von dort geladen. Es besteht
          keine Verbindung zu Servern von Google oder anderen Anbietern.
        </p>
      </LegalSection>

      <LegalSection title="8. Kontaktformular und E-Mail">
        <p>
          Wenn du uns über das Kontaktformular oder per E-Mail schreibst, verarbeiten wir deinen Namen (beim Formular),
          deine E-Mail-Adresse und den Inhalt deiner Nachricht, um deine Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, wenn deine Anfrage mit einem
          Vertrag oder dessen Anbahnung zusammenhängt, sonst Art. 6 Abs. 1 lit. f DSGVO (Interesse an der Beantwortung
          von Anfragen). Wir löschen die Daten, sobald sie nicht mehr erforderlich sind, sofern keine gesetzlichen
          Aufbewahrungspflichten bestehen.
        </p>
        <p>
          Nachrichten aus dem Kontaktformular werden über den Dienst Netlify Forms unseres Hosters Netlify (siehe
          Abschnitt 3) entgegengenommen, dort gespeichert und an unser E-Mail-Postfach weitergeleitet. Es gelten der
          dort genannte Vertrag zur Auftragsverarbeitung und die Garantien für die Übermittlung in die USA.
        </p>
        <p>
          Unser E-Mail-Postfach wird von der IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, betrieben. Mit IONOS
          besteht ein Vertrag zur Auftragsverarbeitung.
        </p>
      </LegalSection>

      <LegalSection title="9. Deine Rechte">
        <p>Du hast gegenüber uns jederzeit das Recht auf</p>
        <ul>
          <li>Auskunft über deine bei uns gespeicherten Daten (Art. 15 DSGVO),</li>
          <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
          <li>Löschung (Art. 17 DSGVO),</li>
          <li>Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
          <li>Datenübertragbarkeit (Art. 20 DSGVO).</li>
        </ul>
        <p className="font-medium">
          Widerspruchsrecht: Soweit wir Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeiten, kannst du
          dieser Verarbeitung aus Gründen, die sich aus deiner besonderen Situation ergeben, jederzeit widersprechen
          (Art. 21 DSGVO).
        </p>
        <p>Für alle Anfragen genügt eine E-Mail an {mail}.</p>
        <p>
          Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren (Art. 77 DSGVO), zum Beispiel beim
          Unabhängigen Datenschutzzentrum Saarland, Fritz-Dobisch-Straße 12, 66111 Saarbrücken.
        </p>
      </LegalSection>

      <LegalSection title="10. Verschlüsselung">
        <p>
          Diese Website wird ausschließlich über eine verschlüsselte Verbindung (HTTPS/TLS) ausgeliefert. Du erkennst
          das am Schloss-Symbol in der Adresszeile deines Browsers.
        </p>
      </LegalSection>

      <LegalSection title="11. Änderungen">
        <p>
          Wir passen diese Datenschutzerklärung an, wenn sich die Website oder die rechtlichen Vorgaben ändern. Es gilt
          die jeweils hier veröffentlichte Fassung.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
