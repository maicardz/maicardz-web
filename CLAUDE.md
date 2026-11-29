@AGENTS.md

# Projekt

Siehe [docs/PROJEKTPLAN.md](docs/PROJEKTPLAN.md) für Ziel, Architektur, Datenmodell und Meilensteine.

- Nayax ist die Quelle für Fachbelegung, Preise und Bestand. Kein Shopify, kein CMS, keine Datenbank.
- Stammdaten der Automaten (Standort, Öffnungszeiten) stehen in `src/content/machines.ts`, Produktinfos (Bild, Text, TCG) in `src/content/products.ts`.
- Nayax-Token nur serverseitig verwenden (Server Components, Route Handler), nie im Client.
- Styling nur mit Tailwind-Klassen und shadcn/ui-Komponenten, keine Inline-Styles. Fehlende Komponenten mit `pnpm dlx shadcn@latest add <name>` hinzufügen.
- UI-Texte auf Deutsch.
