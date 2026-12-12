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
    locationHint: "Beim Ausgang der Scan & Go Kassen, zwischen Optiker und Apotheke",
    photo: { src: "/machines/globus-losheim.jpg", alt: "Der maicardz-Automat im Globus Losheim" },
    directions: {
      intro: "Ihr findet unseren Automaten beim Ausgang der Scan & Go Kassen, zwischen Optiker und Apotheke.",
      steps: [
        "Rein durch den Haupteingang",
        "Rechts den Gang runter",
        "Zum Ausgang der Scan & Go Kassen",
        "Zwischen Optiker und Apotheke",
      ],
      image: {
        src: "/machines/globus-losheim-weg.jpg",
        alt: "Gang bei den Scan & Go Kassen im Globus Losheim, rechts der maicardz-Automat",
      },
    },
  },
];
