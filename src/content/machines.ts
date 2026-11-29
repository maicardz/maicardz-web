import type { Machine } from "@/lib/machines/types";

// BEISPIELDATEN: durch die echten Automaten ersetzen.
// `nayaxMachineId` verknüpft den Eintrag mit dem Automaten in Nayax.
export const machines: Machine[] = [
  {
    slug: "innenstadt",
    name: "Automat Innenstadt",
    nayaxMachineId: "demo-1",
    status: "aktiv",
    address: { street: "Musterstraße 1", postalCode: "10115", city: "Berlin" },
    coordinates: { lat: 52.52, lng: 13.405 },
    openingHours: [
      { days: "Mo–Fr", hours: "07:00–22:00" },
      { days: "Sa", hours: "08:00–22:00" },
      { days: "So", hours: "10:00–20:00" },
    ],
    locationHint: "Im Eingangsbereich, direkt neben den Schließfächern.",
  },
  {
    slug: "hauptbahnhof",
    name: "Automat Hauptbahnhof",
    nayaxMachineId: "demo-2",
    status: "geplant",
    address: { street: "Beispielplatz 5", postalCode: "10557", city: "Berlin" },
    coordinates: { lat: 52.5251, lng: 13.3694 },
    openingHours: [{ days: "Mo–So", hours: "rund um die Uhr" }],
  },
];
