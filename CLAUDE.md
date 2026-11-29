@AGENTS.md

# Projekt

Siehe [docs/PROJEKTPLAN.md](docs/PROJEKTPLAN.md) für Ziel, Architektur, Datenmodell und Meilensteine.

- Nayax ist die Quelle für Fachbelegung, Preise und Bestand. Kein Shopify, kein CMS, keine Datenbank.
- Stammdaten der Automaten (Standort, Öffnungszeiten) stehen in `src/content/machines.ts`, Produktinfos (Bild, Text, TCG) in `src/content/products.ts`.
- Nayax-Token nur serverseitig verwenden (Server Components, Route Handler), nie im Client.
- Styling nur mit Tailwind-Klassen und shadcn/ui-Komponenten, keine Inline-Styles. Fehlende Komponenten mit `pnpm dlx shadcn@latest add <name>` hinzufügen.
- UI-Texte auf Deutsch.
- „maicardz“ immer klein schreiben. Im UI das „z“ in Markenrot (`text-brand`), dafür `<BrandName />` bzw. `<Wordmark />`/`<Logo />` aus `src/components/brand.tsx` nutzen.
- Hosting: Netlify, Deploy bei jedem Push auf `main`.
- Design „Sammelalbum“: Farben nur über die Theme-Variablen in `globals.css` (`brand`, `paper`, …). Schriften: `font-heading` (Bricolage Grotesque), `font-sans` (Instrument Sans), `font-mono` (JetBrains Mono) für Etiketten wie Fachnummern. Light/Dark per Klasse über next-themes.
- Animationen mit `motion` (`motion/react`). Inhalte im ersten sichtbaren Bereich mit `<FadeIn>` (reines CSS), weiter unten mit `<Reveal>`/`<StaggerList>`. Bewegung immer mit `motion-reduce:` bzw. `MotionConfig reducedMotion="user"` abschaltbar halten.
