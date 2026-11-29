export const gameLabels = {
  pokemon: "Pokémon",
  "one-piece": "One Piece",
  yugioh: "Yu-Gi-Oh!",
  lorcana: "Lorcana",
  magic: "Magic",
  sonstiges: "Sonstiges",
} as const;

export type Game = keyof typeof gameLabels;

export const categoryLabels = {
  booster: "Booster",
  display: "Display",
  etb: "Elite-Trainer-Box",
  "starter-deck": "Starter-Deck",
  zubehoer: "Zubehör",
  sonstiges: "Sonstiges",
} as const;

export type ProductCategory = keyof typeof categoryLabels;

export type MachineStatus = "aktiv" | "wartung" | "geplant";

/** Stammdaten eines Automaten. Pflege in src/content/machines.ts, nicht in Nayax. */
export type Machine = {
  slug: string;
  name: string;
  nayaxMachineId: string;
  status: MachineStatus;
  address: { street: string; postalCode: string; city: string };
  coordinates: { lat: number; lng: number };
  /** Öffnungszeiten des Gebäudes, in dem der Automat steht. */
  openingHours: { days: string; hours: string }[];
  /** Wo genau im Gebäude, z. B. „Im Eingangsbereich links“. */
  locationHint?: string;
};

/** Produktinfos, die Nayax nicht liefert (Bild, Text, TCG). Schlüssel ist der Nayax-Produktcode. */
export type CatalogEntry = {
  slug: string;
  name: string;
  game: Game;
  category: ProductCategory;
  description?: string;
  /** Pfad unter /public, z. B. "/products/pokemon-booster.webp". */
  image?: string;
};

/** Ein Fach (Spirale), wie es die Datenquelle (Nayax) liefert. */
export type InventorySlot = {
  slot: string;
  productCode: string;
  productName: string;
  priceCents: number;
  stock: number;
};

export type Inventory = {
  /** ISO-Zeitstempel des Abrufs. */
  updatedAt: string;
  slots: InventorySlot[];
  /** Beispieldaten statt echtem Bestand (Testquelle). Die Seite weist dann darauf hin. */
  isSample?: boolean;
};

/** Ein Produkt im Automaten. Mehrere Fächer mit demselben Produkt werden zusammengefasst. */
export type MachineProduct = CatalogEntry & {
  code: string;
  priceCents: number;
  stock: number;
  slots: string[];
};
