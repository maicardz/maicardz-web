import type { Machine } from "@/lib/machines/types";

// `nayaxMachineId` verknüpft den Eintrag mit dem Automaten in Nayax.
export const machines: Machine[] = [
  {
    slug: "globus-losheim",
    name: "Globus Losheim",
    // MachineID aus `pnpm nayax machines` (in Nayax heißt der Automat noch „Neuer Automat“).
    nayaxMachineId: "594893493",
    status: "aktiv",
    address: { street: "Haagstraße 60", postalCode: "66679", city: "Losheim am See" },
    coordinates: { lat: 49.511965, lng: 6.7554256 },
    // Öffnungszeiten der Globus Markthalle laut globus.de/losheim (Stand 29.11.2026)
    openingHours: [
      { days: "Mo–Sa", hours: "08:00–20:00" },
      { days: "So", hours: "geschlossen" },
    ],
    locationHint: "Nach dem Eingang rechts, direkt bei den SB-Kassen",
    directions: {
      steps: ["Rein durch den Haupteingang", "Rechts den Gang runter", "Direkt bei den SB-Kassen"],
      // Foto folgt: als public/machines/globus-losheim.jpg ablegen und hier eintragen.
      // image: { src: "/machines/globus-losheim.jpg", alt: "Der maicardz-Automat im Globus Losheim bei den SB-Kassen" },
    },
  },
];
