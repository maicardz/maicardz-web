# Projektplan Maicardz

Stand: 28.11.2026

## 1. Ziel

Eine Website für den Verkauf von TCG-Produkten (Pokémon, One Piece, Yu-Gi-Oh!, Lorcana, …) über zwei Kanäle:

1. **Verkaufsautomaten**: Pro Automat eine Seite mit Standort (Karte), Öffnungszeiten und aktuellem Bestand. Weitere Automaten kommen später dazu.
2. **Online-Shop**: Verkauf des Bestands, der gerade in keinem Automaten liegt (Lager).

Produkte und Bestand werden an **einer** Stelle gepflegt (Shopify).

## 2. Scope

**In Scope (v1)**
- Online-Shop (Sealed-Ware) mit Shopify-Checkout
- Übersicht aller Automaten mit Karte
- Automaten-Detailseite mit Bestand, Standort und Öffnungszeiten
- Automatischer Bestandsabgleich der Automaten über Nayax
- Rechtstexte (Impressum, Datenschutz, AGB, Widerruf), Consent, Analytics, SEO

**Out of Scope (v1)**
- Einzelkarten / Cardmarket-Anbindung (später prüfen)
- Reservierung von Automaten-Ware online („Click & Collect am Automaten“)
- Kundenkonten über den Shopify-Standard hinaus
- Mehrsprachigkeit (Struktur aber offen halten)

## 3. Architektur

```
            ┌────────────────────┐
            │   Nayax (Lynx API) │  Verkäufe pro Automat / Fach
            └─────────┬──────────┘
                      │ Polling (Cron) oder Webhook
                      ▼
            ┌────────────────────┐
            │  Sync (Next.js     │  Route Handler + Cron
            │  Route Handler)    │  bucht Bestand pro Standort ab
            └─────────┬──────────┘
                      │ Admin API
                      ▼
┌──────────────────────────────────────────────┐
│ Shopify (Source of Truth)                    │
│  • Produkte, Preise, SEO-Felder              │
│  • Standorte: "Lager" + 1 je Automat         │
│  • Metaobject "Automat" (Adresse, Geo, …)    │
│  • Checkout, Zahlung, Steuern, Versand       │
└─────────┬────────────────────────┬───────────┘
          │ Storefront API         │ Webhooks (Bestand/Produkt)
          ▼                        ▼
┌──────────────────────────────────────────────┐
│ Next.js (App Router, dieses Repo)            │
│  • Shop, Automaten-Seiten, Karte (Leaflet)   │
│  • ISR + On-Demand-Revalidation              │
└──────────────────────────────────────────────┘
```

### Stack

| Bereich | Wahl | Begründung |
|---|---|---|
| Frontend | Next.js (App Router), TypeScript, Tailwind | SSR/ISR für SEO, Headless-Flexibilität |
| Commerce | Shopify (Basic) + Storefront API + Admin API | Checkout, Zahlung, Steuern, Rechtliches fertig |
| Automaten | Nayax (Lynx API) | Ist im Automaten verbaut |
| Karte | Leaflet + OpenStreetMap-Tiles | Kein Google-Consent nötig (DSGVO) |
| Analytics | Plausible oder Umami (cookieless) + Shopify Analytics (`@shopify/hydrogen-react`) + Shopify Customer Events für den Checkout | Datenschutzfreundlich, ein Reporting in Shopify |
| Hosting | Vercel (inkl. Cron) | Passt zu Next.js, ISR und Cron ohne Zusatzaufwand |

### Datenmodell in Shopify

- **Standorte (Locations)**
  - `Lager`: „Online-Bestellungen ausführen“ **an**
  - `Automat <Name>`: „Online-Bestellungen ausführen“ **aus**
- **Metaobject `vending_machine`**
  - `name`, `slug`, `location_id` (Verknüpfung zum Shopify-Standort)
  - `address`, `latitude`, `longitude`
  - `opening_hours` (Öffnungszeiten des Gebäudes), `description`, `images`
  - `nayax_machine_id`
  - `status` (aktiv / Wartung / geplant)
- **Produkt-Metafelder**
  - `tcg.game` (Pokémon, One Piece, …)
  - `tcg.set`, `tcg.product_type` (Booster, Display, ETB, …)
  - `tcg.release_date`
- **Fachbelegung (Planogramm)**: Zuordnung Nayax-Fach → Shopify-Variante. Wo sie gespeichert wird, ist noch offen (Metafeld am Metaobject als JSON oder Nayax Product Map als führendes System), siehe offene Fragen.

### Routen

| Route | Inhalt | Rendering |
|---|---|---|
| `/` | Startseite: Automaten-Teaser, neue Produkte | ISR |
| `/automaten` | Karte + Liste aller Automaten | ISR |
| `/automaten/[slug]` | Standort, Karte, Öffnungszeiten, Bestand | ISR, Revalidation bei Bestandsänderung |
| `/shop`, `/shop/[game]` | Produktliste, Filter nach TCG | ISR |
| `/produkt/[handle]` | Produktdetail | ISR |
| `/warenkorb` | Cart (Storefront API), Weiterleitung zum Shopify-Checkout | dynamisch |
| `/api/revalidate` | Shopify-Webhooks → `revalidateTag` | Route Handler |
| `/api/sync/nayax` | Nayax-Verkäufe → Shopify-Bestand | Route Handler (Cron) |
| `/impressum`, `/datenschutz`, `/agb`, `/widerruf` | Rechtstexte (aus Shopify Policies) | statisch |

## 4. Bestandsabgleich der Automaten

1. **Befüllen**: Der Betreiber bucht Ware in Shopify vom Lager auf den Standort des Automaten um (Inventory Transfer oder Shopify-POS-App am Automaten).
2. **Verkauf**: Nayax meldet den Verkauf mit Fachnummer. Der Sync ordnet das Fach einer Shopify-Variante zu und reduziert den Bestand am Standort des Automaten.
   - Idempotent über die Nayax-Transaktions-ID, damit Verkäufe nicht doppelt gebucht werden.
3. **Abgleich**: Beim Befüllen prüft der Betreiber den Ist-Bestand und korrigiert Abweichungen (Barzahlungen, Fehlausgaben).
4. **Anzeige**: Die Automaten-Seite zeigt den Bestand mit „Stand: <Zeit des letzten Syncs>“.
5. **Optional**: Die Fachbelegung aus Shopify als `VC_product.xlsx` exportieren und per USB-Stick in den Automaten importieren (Format: Handbuch S. 26).

**Fallback ohne Nayax-API:** Der Betreiber bucht nur manuell beim Befüllen und Abgleichen. Die Seite zeigt dann „ungefährer Bestand“ an.

## 5. SEO

- `generateMetadata` mit den SEO-Feldern aus Shopify (`seo { title description }`)
- `sitemap.ts`, `robots.ts`, Canonical-URLs, Open-Graph-Bilder
- JSON-LD: `Product`/`Offer` (Shop), `LocalBusiness`/`Store` mit `geo` und `openingHours` (Automaten)
- Shopify-Online-Store-Theme per Passwort schützen, damit `*.myshopify.com` nicht als Duplicate Content indexiert wird
- **Lokal:** Google-Unternehmensprofil pro Automat, verlinkt auf `/automaten/[slug]`, mit eigenem Text und Fotos pro Standort
- `next/image` mit Shopify-CDN, Core Web Vitals überwachen

## 6. Analytics & Datenschutz

- Website: Plausible oder Umami (ohne Cookies). Events: „Route geöffnet“, „Automat angesehen“, „In den Warenkorb“
- Shopify Analytics im Headless-Frontend über `sendShopifyAnalytics` / `useShopifyCookies`
- Checkout: Shopify Customer Events / Web Pixels
- Consent-Banner nur, falls GA4 oder Ads-Pixel dazukommen. Consent dann über die Shopify Customer Privacy API abstimmen
- Karte: OSM-Tiles. Den Tile-Server in der Datenschutzerklärung nennen oder Tiles über einen eigenen Proxy laden

## 7. Meilensteine

### M0: Klärung & Setup (Woche 1)
- [ ] Nayax: API-Zugang beantragen (Lynx API) und Doku prüfen
- [ ] Nayax: Prüfen, ob die Fachnummer pro Verkauf ankommt (MDB-Item-Nummer, Product Map)
- [ ] Shopify-Shop anlegen, Headless-Channel installieren, Storefront- und Admin-Tokens anlegen
- [ ] Standorte und Metaobject-Definition in Shopify anlegen
- [ ] Vercel-Projekt, Domain, Umgebungsvariablen
- [ ] Standard-Passwörter am Automaten ändern (Handbuch nennt `000000` / `73194653`)

### M1: Shop-Grundgerüst (Woche 2–3)
- [ ] Storefront-API-Client (`src/lib/shopify`), typisiert mit GraphQL Codegen
- [ ] Layout, Navigation, Design-Grundlagen
- [ ] Produktliste, Filter nach TCG, Produktdetail
- [ ] Warenkorb + Weiterleitung zum Checkout
- [ ] Rechtstexte

### M2: Automaten-Seiten (Woche 3–4)
- [ ] Automaten-Daten aus Metaobjects laden
- [ ] Bestand pro Standort über die Admin API (nur serverseitig)
- [ ] `/automaten` mit Leaflet-Karte, `/automaten/[slug]`
- [ ] Webhook `/api/revalidate` (inventory_levels/update, products/update)

### M3: Nayax-Sync (Woche 4–5)
- [ ] Nayax-Client, Abfrage der Verkäufe pro Automat
- [ ] Mapping Fach → Variante
- [ ] Cron-Job `/api/sync/nayax`, idempotent mit Speicher für verarbeitete Transaktionen (z. B. Vercel KV / Upstash)
- [ ] Monitoring: Alarm bei fehlgeschlagenem Sync oder unbekanntem Fach

### M4: SEO, Analytics, Launch (Woche 5–6)
- [ ] Metadaten, Sitemap, JSON-LD
- [ ] Analytics, Pixels, ggf. Consent
- [ ] Google-Unternehmensprofil für den ersten Automaten
- [ ] Lighthouse/CWV-Check, Testbestellung, Go-live

### Später
- Weitere Automaten (nur Standort und Metaobject anlegen, sonst kein Code nötig)
- Einzelkarten / Cardmarket
- Benachrichtigung „wieder im Automaten verfügbar“
- Reservierung / Abholung am Automaten

## 8. Offene Fragen

| # | Frage | Wer |
|---|---|---|
| 1 | Gibt Nayax API-Zugang für das Konto? Welche Endpunkte (Verkäufe, Product Map, Bestand)? | Betreiber ↔ Nayax |
| 2 | Kommt die Fachnummer pro Verkauf bei Nayax an? | Betreiber ↔ Nayax / Vending Concepts |
| 3 | Welches System ist bei der Fachbelegung führend: Shopify oder Nayax Product Map? | Team |
| 4 | Werden Barzahlungen akzeptiert? Wenn ja: Wie werden sie erfasst? | Betreiber |
| 5 | Nur Sealed-Ware oder auch Einzelkarten? | Betreiber |
| 6 | Domain, Branding, Logo | Betreiber |
| 7 | Versand: Anbieter, Kosten, Abholung möglich? | Betreiber |

## 9. Risiken

| Risiko | Auswirkung | Gegenmaßnahme |
|---|---|---|
| Kein Nayax-API-Zugang | Bestand am Automaten nur manuell | Fallback „ungefährer Bestand“, Abgleich beim Befüllen |
| Bestand weicht ab (Bar, Fehlausgabe) | Falsche Anzeige | Zeit des letzten Syncs anzeigen, regelmäßig abgleichen |
| Shopify-API-Limits bei vielen Automaten | Sync verzögert | Bulk-Mutations, Sync gestaffelt |
| Headless-Mehraufwand ggü. Theme | Mehr Entwicklungszeit | Fertige Commerce-Bausteine nutzen (`@shopify/hydrogen-react`) |
