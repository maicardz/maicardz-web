import type { CatalogEntry } from "@/lib/machines/types";

// Ergänzt die Produkte aus Nayax um Bild, Beschreibung und TCG.
// Schlüssel ist die NayaxProductID (als Text, z. B. "1234567"). Produkte ohne Eintrag erscheinen trotzdem,
// dann mit dem Namen aus Nayax und ohne Bild. IDs auflisten: `pnpm nayax products <MachineID>`.
// BEISPIELDATEN: Schlüssel P001 … durch die echten NayaxProductIDs ersetzen.
export const catalog: Record<string, CatalogEntry> = {
  P001: {
    slug: "pokemon-booster",
    name: "Pokémon – Booster",
    game: "pokemon",
    category: "booster",
    description: "Ein Booster mit 10 Karten aus der aktuellen Pokémon-Erweiterung.",
  },
  P002: {
    slug: "pokemon-blister",
    name: "Pokémon – 3er-Blister",
    game: "pokemon",
    category: "booster",
    description: "Drei Booster und eine Promo-Karte im Blister.",
  },
  P003: {
    slug: "pokemon-elite-trainer-box",
    name: "Pokémon – Elite-Trainer-Box",
    game: "pokemon",
    category: "etb",
    description: "9 Booster, Kartenhüllen, Energiekarten, Würfel und eine Aufbewahrungsbox.",
  },
  P004: {
    slug: "one-piece-booster",
    name: "One Piece – Booster",
    game: "one-piece",
    category: "booster",
    description: "Ein Booster mit 12 Karten aus dem One Piece Card Game.",
  },
  P005: {
    slug: "one-piece-starter-deck",
    name: "One Piece – Starter-Deck",
    game: "one-piece",
    category: "starter-deck",
    description: "Ein spielfertiges Deck mit 51 Karten. Ideal für den Einstieg.",
  },
  P006: {
    slug: "yugioh-booster",
    name: "Yu-Gi-Oh! – Booster",
    game: "yugioh",
    category: "booster",
    description: "Ein Booster mit 9 Karten aus der aktuellen Yu-Gi-Oh!-Erweiterung.",
  },
  P007: {
    slug: "lorcana-booster",
    name: "Disney Lorcana – Booster",
    game: "lorcana",
    category: "booster",
    description: "Ein Booster mit 12 Karten aus dem Disney Lorcana TCG.",
  },
  P008: {
    slug: "magic-play-booster",
    name: "Magic: The Gathering – Play-Booster",
    game: "magic",
    category: "booster",
    description: "Ein Play-Booster mit 14 Karten.",
  },
  P009: {
    slug: "kartenhuellen",
    name: "Kartenhüllen (100 Stück)",
    game: "sonstiges",
    category: "zubehoer",
    description: "Matte Kartenhüllen in Standardgröße, passend für Pokémon, Magic und One Piece.",
  },
  P010: {
    slug: "deckbox",
    name: "Deckbox",
    game: "sonstiges",
    category: "zubehoer",
    description: "Robuste Deckbox für bis zu 100 Karten mit Hülle.",
  },
};
