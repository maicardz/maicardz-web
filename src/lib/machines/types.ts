export const gameLabels = {
  pokemon: "Pokémon",
  "one-piece": "One Piece",
  magic: "Magic",
  "dragon-ball": "Dragon Ball",
  lorcana: "Lorcana",
  riftbound: "Riftbound",
  yugioh: "Yu-Gi-Oh!",
  cyberpunk: "Cyberpunk",
  fussball: "Fußball",
  sonstiges: "Sonstiges",
} as const;

export type Game = keyof typeof gameLabels;

/** Reihenfolge = Reihenfolge der Abschnitte im Automaten-Bestand. */
export const categoryLabels = {
  booster: "Booster",
  special: "Specials",
  zubehoer: "Zubehör",
  sonstiges: "Sonstiges",
} as const;

export type ProductCategory = keyof typeof categoryLabels;

export const languageLabels = {
  de: "Deutsch",
  en: "Englisch",
  jp: "Japanisch",
  cn: "Chinesisch",
} as const;

export type Language = keyof typeof languageLabels;

/** „bald“: Automat steht noch nicht, Sortiment wird aber schon angezeigt. „geplant“ blendet das Sortiment aus. */
export type MachineStatus = "aktiv" | "bald" | "wartung" | "geplant";

/** Stammdaten eines Automaten. Pflege in src/content/machines.ts, nicht in Nayax. */
export type Machine = {
  slug: string;
  name: string;
  nayaxMachineId: string;
  status: MachineStatus;
  address: { street: string; postalCode: string; city: string };
  coordinates: { lat: number; lng: number };
  /** Link zum Google-Maps-Eintrag des Automaten (Teilen → Link kopieren). */
  googleMapsUrl?: string;
  /** Öffnungszeiten des Gebäudes, in dem der Automat steht. */
  openingHours: { days: string; hours: string }[];
  /** Wo genau im Gebäude, z. B. „Im Eingangsbereich links“. */
  locationHint?: string;
  /** Foto vom Automaten vor Ort, Pfad unter /public. */
  photo?: { src: string; alt: string };
  /** Wegbeschreibung im Gebäude, Schritt für Schritt. Wird auf der Automaten-Seite angezeigt. */
  directions?: {
    /** Einleitender Satz über den Schritten. */
    intro?: string;
    steps: string[];
    /** Foto vom Weg zum Automaten, Pfad unter /public, z. B. "/machines/globus-losheim-weg.jpg". */
    image?: { src: string; alt: string };
  };
};

/** Produktinfos, die Nayax nicht liefert (Bild, Text, TCG). Schlüssel ist der Nayax-Produktcode. */
export type CatalogEntry = {
  slug: string;
  name: string;
  game: Game;
  category: ProductCategory;
  language?: Language;
  /** Eckdaten als Aufzählung, z. B. „Inhalt: 10 zufällige Sammelkarten“. */
  details?: string[];
  /** Pfad unter /public, z. B. "/products/pokemon-booster.png". */
  image?: string;
};

/** Ein Fach (Spirale), wie es die Datenquelle liefert. Ohne Nayax sind Fach, Preis und Bestand unbekannt. */
export type InventorySlot = {
  slot?: string;
  productCode: string;
  productName: string;
  priceCents?: number;
  stock?: number;
  /** Produktbild aus Nayax (URL). Ein Bild aus products.ts hat Vorrang. */
  imageUrl?: string;
};

export type Inventory = {
  /** ISO-Zeitstempel des Abrufs. */
  updatedAt: string;
  slots: InventorySlot[];
  /** Echter Bestand aus Nayax. Sonst nur das Sortiment, ohne Preise und Stückzahlen. */
  live: boolean;
};

/**
 * Ein Produkt im Automaten. Mehrere Fächer mit demselben Produkt werden zusammengefasst.
 * Bewusst ohne Preis: Preise zeigen wir nicht an, sie sollen auch nicht im Seitenquelltext landen.
 */
export type MachineProduct = CatalogEntry & {
  code: string;
  stock?: number;
  slots: string[];
};
