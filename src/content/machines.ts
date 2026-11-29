import type { Machine } from "@/lib/machines/types";

// `nayaxMachineId` verknüpft den Eintrag mit dem Automaten in Nayax.
export const machines: Machine[] = [
  {
    slug: "globus-losheim",
    name: "Globus Losheim",
    // TODO: echte Nayax-ID eintragen, sobald der API-Zugang steht. Bis dahin liefert die Testquelle Beispieldaten.
    nayaxMachineId: "demo-1",
    status: "aktiv",
    address: { street: "Haagstraße 60", postalCode: "66679", city: "Losheim am See" },
    coordinates: { lat: 49.511965, lng: 6.7554256 },
    // Öffnungszeiten der Globus Markthalle laut globus.de/losheim (Stand 29.11.2026)
    openingHours: [
      { days: "Mo–Sa", hours: "08:00–20:00" },
      { days: "So", hours: "geschlossen" },
    ],
  },
];
