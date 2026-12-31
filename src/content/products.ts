import type { CatalogEntry } from "@/lib/machines/types";

// Produktinfos, die Nayax nicht liefert: Name, Bild, Eckdaten, TCG, Kategorie.
// Schlüssel ist die NayaxProductID (als Text), darüber steht der Produktcode aus Nayax (DEXProductName).
// IDs per `pnpm nayax products <MachineID>`. Jedes Produkt steht nur einmal hier, auch wenn es in mehreren
// Fächern liegt. Die Reihenfolge hier ist die Reihenfolge auf der Seite. Produkte ohne Eintrag erscheinen
// mit dem Namen aus Nayax und ohne Bild. Ohne Nayax zeigt die Seite genau diese Liste (ohne Preise und Bestand).
//
// Quelle: Produkttexte und -bilder von maicardz (Stand 12/2026), Bilder unter public/products.
export const catalog: Record<string, CatalogEntry> = {
  // ── Booster ──
  // POK-OO-DE
  "561968296741701": {
    slug: "pokemon-optimale-ordnung-de",
    name: "Pokémon Optimale Ordnung Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-optimale-ordnung-de.png",
    details: [
      "Erscheinungsjahr: 03/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega-Zygarde-ex 124/088 (Mega Hyper Rare) (nicht garantiert enthalten)",
    ],
  },
  // POK-DN-DE
  "561968296741702": {
    slug: "pokemon-dunkelnacht-de",
    name: "Pokémon Dunkelnacht Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-dunkelnacht-de.png",
    details: [
      "Erscheinungsjahr: 07/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega-Darkrai-ex 116/083 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-WC-DE
  "561968296741703": {
    slug: "pokemon-wachsendes-chaos-de",
    name: "Pokémon Wachsendes Chaos Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-wachsendes-chaos-de.png",
    details: [
      "Erscheinungsjahr: 05/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega-Quajutsu-ex 122/086 (Mega Hyper Rare) (nicht garantiert enthalten)",
    ],
  },
  // POK-FF-DE
  "561968296741704": {
    slug: "pokemon-fatale-flammen-de",
    name: "Pokémon Fatale Flammen Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-fatale-flammen-de.png",
    details: [
      "Erscheinungsjahr: 11/2025",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega-Glurak X-ex 125/094 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-IX-JP
  "561968296741705": {
    slug: "pokemon-inferno-x-jp",
    name: "Pokémon Inferno X Booster",
    game: "pokemon",
    category: "booster",
    language: "jp",
    image: "/products/pokemon-inferno-x-jp.png",
    details: [
      "Erscheinungsjahr: 09/2025",
      "Inhalt: 5 zufällige Sammelkarten",
      "Set-Highlight: Mega-Glurak X-ex 110/080 (SAR) (nicht garantiert enthalten)",
    ],
  },
  // DRB-FB11-EN
  "126307560458688": {
    slug: "dragon-ball-fb11-en",
    name: "Dragon Ball Super Card Game Fusion World – FB11 Brightness of Hope Booster",
    game: "dragon-ball",
    category: "booster",
    language: "en",
    image: "/products/dragon-ball-fb11-en.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Inhalt: 12 zufällige Sammelkarten",
      "Set-Highlight: Son Goku FB11-121 (Super Alternate Art) (nicht garantiert enthalten)",
    ],
  },
  // MTG-MSH-EN
  "126307560458689": {
    slug: "magic-marvel-super-heroes-en",
    name: "Magic: The Gathering – Marvel Super Heroes Play Booster",
    game: "magic",
    category: "booster",
    language: "en",
    image: "/products/magic-marvel-super-heroes-en.png",
    details: [
      "Erscheinungsjahr: 06/2026",
      "Inhalt: 14 zufällige Sammelkarten",
      "Set-Highlight: The Mind Stone (Borderless) (nicht garantiert enthalten)",
    ],
  },
  // ONP-OP17-JP
  "360745221861451": {
    slug: "one-piece-op17-jp",
    name: "One Piece Card Game OP17 – The World’s Strongest Warriors Booster",
    game: "one-piece",
    category: "booster",
    language: "jp",
    image: "/products/one-piece-op17-jp.png",
    details: [
      "Erscheinungsjahr: 08/2026",
      "Inhalt: 6 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Monkey D. Luffy EB04-061 (Pirate Crew Super Parallel) (nicht garantiert enthalten)",
    ],
  },
  // ONP-OP17-EN
  "360745221861452": {
    slug: "one-piece-op17-en",
    name: "One Piece Card Game OP17 – The World’s Strongest Warriors Booster",
    game: "one-piece",
    category: "booster",
    language: "en",
    image: "/products/one-piece-op17-en.png",
    details: [
      "Erscheinungsjahr: 08/2026",
      "Inhalt: 12 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Monkey D. Luffy EB04-061 (Pirate Crew Super Parallel) (nicht garantiert enthalten)",
    ],
  },
  // ONP-OP18-EN
  "360745221861453": {
    slug: "one-piece-op18-en",
    name: "One Piece Card Game OP18 – The Dominance of God Booster",
    game: "one-piece",
    category: "booster",
    language: "en",
    image: "/products/one-piece-op18-en.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Aktuellstes ONE PIECE Hauptset",
      "Inhalt: 12 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Saint Gunko OP18-065 (Super Alt Art) (nicht garantiert enthalten)",
    ],
  },
  // ONP-OP18-JP
  "360745221861454": {
    slug: "one-piece-op18-jp",
    name: "One Piece Card Game OP18 – The Dominance of God Booster",
    game: "one-piece",
    category: "booster",
    language: "jp",
    image: "/products/one-piece-op18-jp.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Aktuellstes ONE PIECE Hauptset",
      "Inhalt: 6 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Saint Gunko OP18-065 (Super Alt Art) (nicht garantiert enthalten)",
    ],
  },
  // ONP-EB05-EN
  "360745221861455": {
    slug: "one-piece-eb05-en",
    name: "One Piece Card Game EB05 – Heroines Edition Vol. 2 Extra Booster",
    game: "one-piece",
    category: "booster",
    language: "en",
    image: "/products/one-piece-eb05-en.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Inhalt: 12 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Nami EB05-055 (Gold-Version) (nicht garantiert enthalten)",
    ],
  },
  // ONP-EB05-JP
  "360745221861456": {
    slug: "one-piece-eb05-jp",
    name: "One Piece Card Game EB05 – Heroines Edition Vol. 2 Extra Booster",
    game: "one-piece",
    category: "booster",
    language: "jp",
    image: "/products/one-piece-eb05-jp.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Inhalt: 6 zufällige Sammelkarten",
      "Ware aus frischen Original-Cases, bestellt bei großen Händlern",
      "Set-Highlight: Nami EB05-055 (Gold-Version) (nicht garantiert enthalten)",
    ],
  },
  // POK-30C-JP
  "561968296741706": {
    slug: "pokemon-30th-celebrations-jp",
    name: "Pokémon 30th Celebrations Booster",
    game: "pokemon",
    category: "booster",
    language: "jp",
    image: "/products/pokemon-30th-celebrations-jp.png",
    details: [
      "Erscheinungsjahr: 09/2026",
      "Inhalt: 6 zufällige Sammelkarten",
      "Set-Highlight: Mew R/RGB (RGB Rare) (nicht garantiert enthalten)",
    ],
  },
  // POK-30J-DE
  "561968296741707": {
    slug: "pokemon-30-jahre-de",
    name: "Pokémon 30 Jahre Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-30-jahre-de.png",
    details: [
      "Erscheinungsjahr: 09/2026",
      "Inhalt: 6 zufällige holografische Karten, darunter 1 von 30 Pikachu-Illustrationen und 1 holografische Basis-Energiekarte",
      "Set-Highlight: Mew R/RGB (RGB Rare) (nicht garantiert enthalten)",
    ],
  },
  // POK-30C-EN
  "561968296741708": {
    slug: "pokemon-30th-celebrations-en",
    name: "Pokémon 30th Celebrations Booster",
    game: "pokemon",
    category: "booster",
    language: "en",
    image: "/products/pokemon-30th-celebrations-en.png",
    details: [
      "Erscheinungsjahr: 09/2026",
      "Inhalt: 6 zufällige Sammelkarten",
      "Set-Highlight: Mew R/RGB (RGB Rare) (nicht garantiert enthalten)",
    ],
  },
  // POK-30C-CN (Bild kommt aus Nayax)
  "111753652872116": {
    slug: "pokemon-30th-celebration-cn",
    name: "Pokémon 30th Celebration Booster",
    game: "pokemon",
    category: "booster",
    language: "cn",
  },
  // POK-EH-DE
  "561968296741709": {
    slug: "pokemon-erhabene-helden-de",
    name: "Pokémon Erhabene Helden Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-erhabene-helden-de.png",
    details: [
      "Erscheinungsjahr: 01/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Pikachu-ex 276/217 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-AH-EN
  "561968296741710": {
    slug: "pokemon-ascended-heroes-en",
    name: "Pokémon Ascended Heroes Booster",
    game: "pokemon",
    category: "booster",
    language: "en",
    image: "/products/pokemon-ascended-heroes-en.png",
    details: [
      "Erscheinungsjahr: 01/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega Gengar ex 284/217 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-PE-DE
  "561968296741711": {
    slug: "pokemon-prismatische-entwicklungen-de",
    name: "Pokémon Prismatische Entwicklungen Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-prismatische-entwicklungen-de.png",
    details: [
      "Erscheinungsjahr: 01/2025",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Nachtara-ex 161/131 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-PEV-EN
  "561968296741712": {
    slug: "pokemon-prismatic-evolutions-en",
    name: "Pokémon Prismatic Evolutions Booster",
    game: "pokemon",
    category: "booster",
    language: "en",
    image: "/products/pokemon-prismatic-evolutions-en.png",
    details: [
      "Erscheinungsjahr: 01/2025",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Umbreon ex 161/131 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-SF-DE (Bild kommt aus Nayax)
  "43500045366975": {
    slug: "pokemon-stuermische-funken-de",
    name: "Pokémon Stürmische Funken Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
  },
  // POK-DH-DE
  "561968296741713": {
    slug: "pokemon-delta-herrschaft-de",
    name: "Pokémon Delta Herrschaft Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-delta-herrschaft-de.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Mega-Rayquaza-ex 138/103 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-ER-JP
  "561968296741714": {
    slug: "pokemon-ewige-rivalen-jp",
    name: "Pokémon Ewige Rivalen Booster",
    game: "pokemon",
    category: "booster",
    language: "jp",
    image: "/products/pokemon-ewige-rivalen-jp.png",
    details: [
      "Erscheinungsjahr: 04/2025",
      "Inhalt: 5 zufällige Sammelkarten",
      "Set-Highlight: Team Rocket's Mewtwo ex 231/182 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-ER-DE
  "561968296741715": {
    slug: "pokemon-ewige-rivalen-de",
    name: "Pokémon Ewige Rivalen Booster",
    game: "pokemon",
    category: "booster",
    language: "de",
    image: "/products/pokemon-ewige-rivalen-de.png",
    details: [
      "Erscheinungsjahr: 05/2025",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Team Rockets Mewtu-ex 231/182 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-DR-EN
  "561968296741716": {
    slug: "pokemon-destined-rivals-en",
    name: "Pokémon Destined Rivals Booster",
    game: "pokemon",
    category: "booster",
    language: "en",
    image: "/products/pokemon-destined-rivals-en.png",
    details: [
      "Erscheinungsjahr: 05/2025",
      "Inhalt: 10 zufällige Sammelkarten",
      "Set-Highlight: Team Rocket's Mewtwo ex 231/182 (SIR) (nicht garantiert enthalten)",
    ],
  },
  // POK-AS-JP
  "561968296741717": {
    slug: "pokemon-aura-seeker-jp",
    name: "Pokémon Aura Seeker Booster",
    game: "pokemon",
    category: "booster",
    language: "jp",
    image: "/products/pokemon-aura-seeker-jp.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Aktuellstes japanisches Pokémon Set",
      "Inhalt: 5 zufällige Sammelkarten",
      "Set-Highlight: Mega-Lucario Z-ex 110/078 (SAR) (nicht garantiert enthalten)",
    ],
  },
  // RIF-RAD-EN
  "126307560458690": {
    slug: "riftbound-radiance-en",
    name: "Riftbound: League of Legends – Radiance Booster",
    game: "riftbound",
    category: "booster",
    language: "en",
    image: "/products/riftbound-radiance-en.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Aktuellstes Riftbound Set",
      "Inhalt: 14 zufällige Sammelkarten",
      "Set-Highlight: Riven, The Exile 173*/167 (Signature) (nicht garantiert enthalten)",
    ],
  },
  // LOR-HYP-DE
  "126307560458691": {
    slug: "lorcana-die-stadt-hyperia-de",
    name: "Disney Lorcana – Die Stadt Hyperia Booster",
    game: "lorcana",
    category: "booster",
    language: "de",
    image: "/products/lorcana-die-stadt-hyperia-de.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Inhalt: 12 zufällige Sammelkarten",
      "Set-Highlight: Mickey Mouse – Best in Town 241/204 (Iconic) (nicht garantiert enthalten)",
    ],
  },
  // TOP-BLF-DE
  "597153442430800": {
    slug: "topps-bundesliga-flagship-de",
    name: "Topps Bundesliga Flagship 2026/27 Booster",
    game: "fussball",
    category: "booster",
    language: "de",
    image: "/products/topps-bundesliga-flagship-de.png",
    details: [
      "Erscheinungsjahr: 09/2026",
      "Inhalt: 10 zufällige Sammelkarten",
      "darunter 2 Sonderkarten",
      "Beispielkarte im Bild: Harry Kane (nicht garantiert enthalten)",
    ],
  },
  // TOP-MAX-EN
  "597153442430801": {
    slug: "topps-match-attax-ucc-en",
    name: "Topps Match Attax UCC 2026/27 Booster",
    game: "fussball",
    category: "booster",
    language: "en",
    image: "/products/topps-match-attax-ucc-en.png",
    details: [
      "Erscheinungsjahr: 09/2026",
      "Inhalt: 8 zufällige Sammelkarten",
      "Set-Highlight: Kylian Mbappé (Real Madrid, #146) (nicht garantiert enthalten)",
    ],
  },
  // YGO-BTB-EN
  "126307560458692": {
    slug: "yugioh-beyond-the-brave-en",
    name: "Yu-Gi-Oh! Beyond the Brave Booster",
    game: "yugioh",
    category: "booster",
    language: "en",
    image: "/products/yugioh-beyond-the-brave-en.png",
    details: [
      "Erscheinungsjahr: 10/2026",
      "Inhalt: 9 zufällige Sammelkarten",
      "Set-Highlight: The Great Gallant Bandit (Starlight Rare) (nicht garantiert enthalten)",
    ],
  },
  // CYB-WNC-EN
  "126307560458693": {
    slug: "cyberpunk-welcome-to-night-city-en",
    name: "Cyberpunk TCG – Welcome to Night City Booster",
    game: "cyberpunk",
    category: "booster",
    language: "en",
    image: "/products/cyberpunk-welcome-to-night-city-en.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Inhalt: 12 zufällige Sammelkarten",
      "Set-Highlight: Sasha Yakovleva – Won't Let You Down 169 (Iconic Secret) (nicht garantiert enthalten)",
    ],
  },

  // ── Specials ──
  // MAI-BAG-DE
  "833894398131014": {
    slug: "maicardz-mystery-pokebag",
    name: "maicardz Mystery Pokébag V1",
    game: "pokemon",
    category: "special",
    language: "de",
    image: "/products/maicardz-mystery-pokebag.png",
    details: [
      "25/30 Tüten: 1× Pokémon Booster auf Deutsch + 1 Bonuskarte (z. B. ex-Karte)",
      "5/30 Tüten: nur 1 Highlight – Glurak, Pikachu-ex, 151 Booster oder 2× 30 Jahre Booster",
      "Welche Tüte was enthält, ist von außen nicht erkennbar",
      "Verpackt von maicardz · Instagram @maicardz.tcg",
    ],
  },
  // POK-TINGR-DE
  "833894398131015": {
    slug: "pokemon-30-jahre-mini-tin-gruen-de",
    name: "Pokémon 30 Jahre Mini Tin (grün)",
    game: "pokemon",
    category: "special",
    language: "de",
    image: "/products/pokemon-30-jahre-mini-tin-de.png",
    details: ["Erscheinungsjahr: 10/2026", "Enthält Boosterpacks, Einzelkarte (vom Motiv der Box) und Stickerbogen"],
  },
  // POK-TINRT-DE
  "833894398131016": {
    slug: "pokemon-30-jahre-mini-tin-rot-de",
    name: "Pokémon 30 Jahre Mini Tin (rot)",
    game: "pokemon",
    category: "special",
    language: "de",
    image: "/products/pokemon-30-jahre-mini-tin-rot-de.png",
    details: ["Erscheinungsjahr: 10/2026", "Enthält Boosterpacks, Einzelkarte (vom Motiv der Box) und Stickerbogen"],
  },
  // POK-BALL-DE
  "833894398131017": {
    slug: "pokemon-pokeball-tin-de",
    name: "Pokémon Pokéball-Tin",
    game: "pokemon",
    category: "special",
    language: "de",
    image: "/products/pokemon-pokeball-tin-de.png",
    details: [
      "Sprache der enthaltenen Booster: Deutsch",
      "Erscheinungsjahr: 09/2025",
      "Enthält 3 Boosterpacks und 2 Stickerbögen",
    ],
  },
  // UDZ-LL-DE
  "833894398131018": {
    slug: "ultimate-dropz-lautrer-liebe-de",
    name: "Ultimate Dropz – FCK „Lautrer Liebe“",
    game: "fussball",
    category: "special",
    language: "de",
    image: "/products/ultimate-dropz-lautrer-liebe-de.png",
    details: [
      "Erscheinungsjahr: 11/2026",
      "Inhalt: 1 Flowpack mit 5 Karten",
      "Die Originalbox enthält 4 Flowpacks, du ziehst eines davon",
      "Pro Box garantiert: 1 On-Card-Autogramm + 2 nummerierte Parallels, verteilt auf die 4 Flowpacks",
      "In welchem Flowpack die Hits stecken, ist nicht bekannt, nicht jedes Pack enthält einen Hit",
      "Chance auf seltene Match-Worn Memorabilia und weitere Highlights",
    ],
  },

  // ── Zubehör ──
  // ZUB-TL
  "116991423801021": {
    slug: "toploader",
    name: "Toploader",
    game: "sonstiges",
    category: "zubehoer",
    image: "/products/toploader.png",
    details: [
      "Inhalt: 1 Toploader (einzeln)",
      "Schutzhülle für eine Sammelkarte in Standardgröße",
      "Abbildung zeigt die Originalverpackung",
      "Schütze deine gezogenen Hits: Karte zuerst in einen Sleeve (Spirale 57), dann in den Toploader",
    ],
  },
  // ZUB-SLV
  "116991423801022": {
    slug: "kartenhuellen",
    name: "Kartenhüllen",
    game: "sonstiges",
    category: "zubehoer",
    image: "/products/kartenhuellen.png",
    details: ["Erscheinungsjahr: 11/2026", "Inhalt: 100 Sleeves"],
  },
};
