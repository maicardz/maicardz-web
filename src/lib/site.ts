export const siteConfig = {
  // Immer klein geschrieben.
  name: "maicardz",
  description:
    "TCG-Automaten für Pokémon, One Piece, Yu‑Gi‑Oh!, Lorcana und mehr. Standorte, Öffnungszeiten und aktueller Bestand.",
  mainNav: [
    { title: "Automaten", href: "/automaten", soon: false },
    { title: "Shop", href: "/shop", soon: true },
  ],
  email: "info@maicardz.de",
  instagram: { handle: "maicardz_tcg", url: "https://www.instagram.com/maicardz_tcg/" },
  legalNav: [
    { title: "Impressum", href: "/impressum" },
    { title: "Datenschutz", href: "/datenschutz" },
  ],
} as const;
