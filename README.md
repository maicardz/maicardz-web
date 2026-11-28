# Maicardz

Website für TCG-Verkaufsautomaten und Online-Shop: Headless-Shopify mit Next.js. Der Bestand der Automaten kommt über Nayax.

Plan, Architektur und Meilensteine: [docs/PROJEKTPLAN.md](docs/PROJEKTPLAN.md)

## Entwicklung

```bash
pnpm install
cp .env.example .env.local   # Werte eintragen
pnpm dev                     # http://localhost:3000
```

## Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- Shopify Storefront API + Admin API
- Nayax Lynx API (Bestandsabgleich der Automaten)
- Leaflet + OpenStreetMap (Karte)
- Hosting: Render (Web Service, Region Frankfurt)
