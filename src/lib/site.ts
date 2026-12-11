export const siteConfig = {
  // Immer klein geschrieben.
  name: "maicardz",
  description:
    "TCG-Automaten für Pokémon, One Piece, Yu‑Gi‑Oh!, Lorcana und mehr. Standorte, Öffnungszeiten und aktueller Bestand.",
  mainNav: [
    { title: "Automaten", href: "/automaten", soon: false },
    { title: "Shop", href: "/shop", soon: true },
    { title: "Kontakt", href: "/kontakt", soon: false },
  ],
  email: "info@maicardz.de",
  instagram: { handle: "maicardz.tcg", url: "https://www.instagram.com/maicardz.tcg/" },
  // Hinweisleiste über dem Header. Nach dem Gewinnspiel auf `false` setzen.
  giveaway: true,
  legalNav: [
    { title: "Impressum", href: "/impressum" },
    { title: "Datenschutz", href: "/datenschutz" },
  ],
} as const;
