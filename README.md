# maicardz

Website für TCG-Verkaufsautomaten: Standorte auf der Karte, Öffnungszeiten und was gerade in welchem Automaten ist.
Fachbelegung, Preise und Bestand kommen aus Nayax.

Plan, Architektur und Meilensteine: [docs/PROJEKTPLAN.md](docs/PROJEKTPLAN.md)

## Entwicklung

```bash
pnpm install
cp .env.example .env.local   # ohne Nayax-Zugang leer lassen, dann laufen Testdaten
pnpm dev                     # http://localhost:3000
```

## Daten pflegen

- Automaten (Standort, Öffnungszeiten, Nayax-ID): [src/content/machines.ts](src/content/machines.ts)
- Produktinfos (Bild, Beschreibung, TCG) je Nayax-Produktcode: [src/content/products.ts](src/content/products.ts),
  Bilder unter `public/products/`

## Stack

- Next.js (App Router, Cache Components), TypeScript, Tailwind CSS, shadcn/ui
- Nayax Lynx API (Fachbelegung, Preise, Bestand)
- Leaflet + OpenStreetMap (Karte)
- Hosting: Netlify, Deploy bei jedem Push auf `main`
