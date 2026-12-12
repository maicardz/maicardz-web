# Projektplan Maicardz

Stand: 29.11.2026 (Hosting auf Netlify, erster Automat: Globus Losheim)

## 1. Ziel

Eine Website für TCG-Verkaufsautomaten (Pokémon, One Piece, Yu-Gi-Oh!, Lorcana, …). Pro Automat gibt es eine Seite mit Standort (Karte), Öffnungszeiten und den Produkten, die gerade im Automaten sind. Man kann darin suchen und jedes Produkt im Detail ansehen. Weitere Automaten kommen später dazu.

Die Seite soll schnell und günstig online gehen. Der Bestand kommt automatisch aus Nayax, niemand pflegt ihn von Hand.

Erster Automat: **Globus Losheim**, Haagstraße 60, 66679 Losheim am See.

## 2. Scope

**In Scope (v1)**
- Übersicht aller Automaten mit Karte
- Automatenseite: Standort, Öffnungszeiten, Produktliste mit Suche und Filter
- Produktdetailseite pro Automat
- Fachbelegung, Preise und Bestand automatisch aus Nayax
- Impressum, Datenschutz, cookielose Analytics, SEO
- Hinweis „Online-Shop kommt bald“ (`/shop`)

**Out of Scope (v1)**
- Online-Shop und Online-Zahlung. Entscheidung 28.11.2026: Shopify (ca. 36 €/Monat) lohnt sich zum Start nicht. Ein früher Shopify-Client liegt in der Git-Historie (Commit `79aae86`), falls der Shop später kommt.
- CMS oder Admin-Oberfläche
- Reservierung von Automaten-Ware
- Einzelkarten
- Mehrsprachigkeit

## 3. Architektur

```
Nayax Lynx API ──(serverseitig, gecacht ~5 Min.)──▶ Next.js ──▶ Besucher
  • Fachbelegung: Fach → Produktcode, Preis
  • Bestand pro Fach

Repo (src/content)
  • machines.ts: Standort, Öffnungszeiten, Nayax-ID je Automat
  • products.ts: Bild, Beschreibung, TCG je Nayax-Produktcode
```

- **Kein eigenes Backend, keine Datenbank.** Next.js liest Nayax in Server Components. `use cache` hält das Ergebnis bis zu 5 Minuten (`cacheLife`). Fällt Nayax aus, bleibt der letzte Stand sichtbar, mit „Stand: …“.
- **Datenquelle austauschbar:** `src/lib/inventory/source.ts` definiert die Schnittstelle. Bis der API-Zugang steht, liefert `catalog-source.ts` das Sortiment aus `src/content/products.ts`, ohne Preise und Bestand. Mit Nayax kommen Preise, Bestand und Fächer dazu, die Seiten bleiben gleich.
- **Suche** läuft im Browser über die Produkte des Automaten. Das sind wenige Dutzend, ein Suchserver ist nicht nötig.
- Liefert Nayax nur Verkäufe und keinen Bestand, kommt SQLite dazu (Befüllmenge minus Verkäufe, Abgleich per Cron). Das entscheidet sich mit der API-Doku.

### Stack

| Bereich | Wahl | Begründung |
|---|---|---|
| Frontend | Next.js (App Router, Cache Components), TypeScript, Tailwind, shadcn/ui | SSR/ISR für SEO, kein eigenes Backend nötig |
| Daten | Nayax Lynx API + Dateien im Repo | Nayax ist schon im Automaten verbaut, keine doppelte Pflege |
| Karte | Leaflet + OpenStreetMap-Tiles | Kein Google-Consent nötig (DSGVO) |
| Analytics | Plausible oder Umami (cookielos) | Kein Consent-Banner nötig |
| Hosting | Netlify | Deploy bei jedem Push auf `main`, kein Server zu pflegen. Details in Abschnitt 5 |
| CI | GitHub Actions: Lint und Typecheck | Fehler fallen vor dem Merge auf |

### Datenmodell

Siehe `src/lib/machines/types.ts`.

- **Machine** (Repo): `slug`, `name`, `nayaxMachineId`, `status` (aktiv / wartung / geplant), Adresse, Koordinaten, Öffnungszeiten des Gebäudes, Lagehinweis
- **InventorySlot** (Nayax): Fach, Produktcode, Produktname, Preis in Cent, Bestand
- **CatalogEntry** (Repo, Schlüssel = Nayax-Produktcode): Slug, Name, TCG, Kategorie, Beschreibung, Bild. Produkte ohne Eintrag erscheinen mit dem Namen aus Nayax und ohne Bild.
- **MachineProduct** (berechnet): Fächer mit gleichem Produkt zusammengefasst, Bestand summiert

### Routen

| Route | Inhalt | Rendering |
|---|---|---|
| `/` | Startseite, Automaten-Teaser | statisch |
| `/automaten` | Karte + Liste aller Automaten | statisch |
| `/automaten/[slug]` | Standort, Karte, Öffnungszeiten, Produkte mit Suche | Partial Prerender, Bestand alle 5 Min. neu |
| `/automaten/[slug]/[produkt]` | Produktdetail: Bild, Bestand, Fach, Standort (Preise werden nicht angezeigt) | Partial Prerender |
| `/shop` | „Online-Shop kommt bald“ | statisch |
| `/api/health` | Health-Check | dynamisch |
| `/impressum`, `/datenschutz` | Rechtstexte | statisch |

## 4. Bestand aus Nayax

1. **Befüllen:** Der Betreiber befüllt den Automaten und erfasst das in Nayax (App oder Management Suite).
2. **Verkauf:** Nayax zieht den Bestand des Fachs automatisch ab.
3. **Anzeige:** Die Website liest Fachbelegung und Bestand aus Nayax und zeigt „Stand: <Zeit des Abrufs>“.
4. **Neues Produkt:** Erscheint automatisch. Für Bild und Beschreibung einen Eintrag in `src/content/products.ts` ergänzen.

Zu klären mit der API-Doku: Liefert Nayax den Bestand pro Fach direkt? Können Produktbilder in Nayax hinterlegt werden? Siehe offene Fragen.

## 5. Hosting

- **Netlify**, verbunden mit `maicardz/maicardz-web`. Jeder Push auf `main` geht live, Pull Requests bekommen eine Vorschau.
- Umgebungsvariablen (`NAYAX_*`, `NEXT_PUBLIC_SITE_URL`) in den Netlify-Einstellungen pflegen.
- **Cache:** `use cache` läuft auf Netlify in den Serverless-Funktionen. Der Bestand ist dadurch höchstens wenige Minuten alt.
- Bis 29.11.2026 war ein Docker-Setup für Hetzner geplant (Commit `28bf4cc`). Es wurde zugunsten von Netlify entfernt.

## 6. SEO

- `generateMetadata` je Automat und Produkt
- `sitemap.ts`, `robots.ts`, Canonical-URLs, Open-Graph-Bilder
- JSON-LD: `LocalBusiness`/`Store` mit `geo` und `openingHours` je Automat, `Product`/`Offer` je Produkt
- Google-Unternehmensprofil pro Automat, verlinkt auf `/automaten/[slug]`

## 7. Datenschutz

- Analytics cookielos (Plausible oder Umami), kein Consent-Banner
- Karte: OSM-Tiles. Den Tile-Server in der Datenschutzerklärung nennen oder Tiles später über einen eigenen Proxy laden
- „Route planen“ ist ein normaler Link zu Google Maps, nichts ist eingebettet
- Hosting bei Netlify (USA) in der Datenschutzerklärung nennen, Auftragsverarbeitungsvertrag mit Netlify abschließen

## 8. Meilensteine

### M1: Grundgerüst ✅
- [x] Layout, Navigation, shadcn/ui
- [x] Datenmodell, Testdaten, austauschbare Datenquelle
- [x] `/automaten` mit Karte, Automatenseite mit Suche und Filter, Produktdetail
- [x] Hosting auf Netlify, CI mit Lint und Typecheck

### M2: Online gehen
- [x] Erster Automat: Globus Losheim
- [x] Logo und Farben (Rot #b10d0f), Dark Mode nach Systemeinstellung
- [x] Netlify
- [ ] Lagehinweis im Globus (wo steht der Automat genau?)
- [ ] Eigene Domain
- [ ] Impressum und Datenschutz

### M3: Nayax-Anbindung
- [x] API-Zugang (Lynx Read Access, von Nayax am 12.12.2026 eingerichtet)
- [x] Nayax-Quelle für `InventorySource` (`src/lib/inventory/nayax-source.ts`, gegen echte API getestet)
- [x] Produktcodes, Bilder und Texte in `src/content/products.ts`
- [ ] `NAYAX_API_TOKEN` in Netlify setzen

**Erkenntnisse aus der echten API (12.12.2026):**
- Preise in Euro (6.5). Pro Fach meist leer, dann gilt der Standardpreis aus dem Produktstamm (`/v1/products/{id}`).
- Pickliste leer: Bestand = PAR minus fehlende Menge. Stimmt nur, wenn beim Befüllen jedes Fach bis PAR aufgefüllt wird.
- „Show Token“ in Nayax Core erzeugt einen neuen Token, der alte wird damit ungültig.

**Anbinden, sobald das Konto da ist:**
1. Token erzeugen: Nayax Core → Account Settings → Security and Login → User Tokens → „Lynx Token“. Für Produktion ggf. Freischaltung beim Nayax-Support anfragen.
2. `NAYAX_API_TOKEN=…` in `.env.local` eintragen.
3. `pnpm nayax machines` → MachineID des Automaten in `src/content/machines.ts` bei `nayaxMachineId` eintragen.
4. `pnpm nayax products <MachineID>` → prüfen: Preise als 6.5 (`NAYAX_PRICE_UNIT=euro`) oder 650 (`cent`)? Ist `ProductName`/`OnHandStock` in der Pickliste gefüllt?
5. NayaxProductIDs als Schlüssel in `src/content/products.ts` eintragen, Bilder unter `public/products/`.
6. `pnpm dev` und die Automatenseite prüfen (der „Vorschau“-Hinweis verschwindet).
7. `NAYAX_API_TOKEN` (und ggf. `NAYAX_PRICE_UNIT`) in Netlify unter Environment variables setzen, neu deployen.
- [ ] Falls nötig: SQLite und Cron für den Bestand
- [ ] Monitoring: Hinweis bei fehlgeschlagenem Abruf

### M4: SEO und Analytics
- [ ] Sitemap, robots, JSON-LD, OG-Bilder
- [ ] Analytics
- [ ] Google-Unternehmensprofil für den ersten Automaten
- [ ] Lighthouse/CWV-Check

### Später
- Weitere Automaten (Eintrag in `machines.ts`, sonst kein Code nötig)
- Ansicht als Raster wie im Automaten
- Suche über alle Automaten („Wo gibt es …?“)
- Online-Shop (Shopify oder Stripe)
- Benachrichtigung „wieder verfügbar“

## 9. Offene Fragen

| # | Frage | Wer |
|---|---|---|
| 1 | Gibt Nayax API-Zugang für das Konto? Welche Endpunkte (Fachbelegung, Bestand, Verkäufe)? | Betreiber ↔ Nayax |
| 2 | Liefert Nayax den Bestand pro Fach, oder nur Verkäufe? | Betreiber ↔ Nayax |
| 3 | Können in Nayax Produktbilder hinterlegt werden? | Betreiber ↔ Nayax |
| 4 | Wie wird das Befüllen in Nayax erfasst? | Betreiber |
| 5 | Domain | Betreiber |
| 6 | Wo genau im Globus Losheim steht der Automat? | Betreiber |

## 10. Risiken

| Risiko | Auswirkung | Gegenmaßnahme |
|---|---|---|
| Kein Nayax-API-Zugang | Kein automatischer Bestand | Testdaten-Quelle durch eine einfache Pflege-Quelle ersetzen, z. B. eine Datei im Repo |
| Nayax liefert nur Verkäufe | Bestand muss selbst berechnet werden | SQLite + Cron, Abgleich beim Befüllen |
| Bestand weicht ab (Fehlausgabe, Barzahlung) | Falsche Anzeige | „Stand“ anzeigen, Betreiber gleicht beim Befüllen ab |
| Nayax-API langsam oder down | Seite lädt langsam | Cache mit 5 Min. Lebensdauer, Ausfall zeigt letzten Stand |
