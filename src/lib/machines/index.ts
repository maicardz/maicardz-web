import "server-only";

import { catalog } from "@/content/products";
import { machines } from "@/content/machines";
import { getInventory } from "@/lib/inventory";
import type { Inventory, Machine, MachineProduct } from "@/lib/machines/types";

export function getMachines(): Machine[] {
  return machines;
}

export function getMachine(slug: string): Machine | undefined {
  return machines.find((machine) => machine.slug === slug);
}

export type MachineProducts = {
  updatedAt: string;
  /** Echter Bestand aus Nayax. Sonst nur das Sortiment, ohne Preise und Stückzahlen. */
  live: boolean;
  /** Bestand konnte nicht abgerufen werden (z. B. Nayax nicht erreichbar) und es gibt keinen Stand im Cache. */
  unavailable?: boolean;
  products: MachineProduct[];
};

const catalogOrder = new Map(Object.keys(catalog).map((code, index) => [code, index]));

/** Produkte eines Automaten: verfügbare zuerst, dann in der Reihenfolge aus products.ts, Unbekanntes alphabetisch. */
export async function getMachineProducts(machine: Machine): Promise<MachineProducts> {
  let inventory: Inventory;
  try {
    inventory = await getInventory(machine.nayaxMachineId);
  } catch (error) {
    // Seite und Build sollen nicht abbrechen, wenn Nayax ausfällt. Fehler landet im Netlify-Log.
    console.error(`Bestand für ${machine.slug} nicht abrufbar:`, error);
    return { updatedAt: new Date().toISOString(), live: false, unavailable: true, products: [] };
  }
  const order = (product: MachineProduct) => catalogOrder.get(product.code) ?? Number.MAX_SAFE_INTEGER;
  const soldOut = (product: MachineProduct) => Number(product.stock !== undefined && product.stock <= 0);
  const products = groupByProduct(inventory).sort(
    (a, b) => soldOut(a) - soldOut(b) || order(a) - order(b) || a.name.localeCompare(b.name, "de"),
  );
  return { updatedAt: inventory.updatedAt, live: inventory.live, products };
}

export async function getMachineProduct(machine: Machine, productSlug: string) {
  const { products, ...meta } = await getMachineProducts(machine);
  // Bestand nicht abrufbar: kein 404, die Seite zeigt stattdessen einen Hinweis.
  if (meta.unavailable) return { ...meta, product: undefined };
  const product = products.find((entry) => entry.slug === productSlug);
  return product ? { ...meta, product } : undefined;
}

function groupByProduct(inventory: Inventory): MachineProduct[] {
  const byCode = new Map<string, MachineProduct>();

  for (const slot of inventory.slots) {
    const existing = byCode.get(slot.productCode);
    if (existing) {
      if (slot.stock !== undefined) existing.stock = (existing.stock ?? 0) + slot.stock;
      if (slot.priceCents !== undefined) {
        existing.priceCents = Math.min(existing.priceCents ?? slot.priceCents, slot.priceCents);
      }
      if (slot.slot) existing.slots.push(slot.slot);
      continue;
    }

    const entry = catalog[slot.productCode] ?? {
      slug: slugify(slot.productName),
      name: slot.productName,
      game: "sonstiges",
      category: "sonstiges",
    };
    byCode.set(slot.productCode, {
      ...entry,
      // Bild aus products.ts, sonst aus Nayax. Ohne beides zeigt ProductImage die maicardz-Kartenrückseite.
      image: entry.image ?? slot.imageUrl,
      code: slot.productCode,
      priceCents: slot.priceCents,
      stock: slot.stock,
      slots: slot.slot ? [slot.slot] : [],
    });
  }

  return [...byCode.values()];
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replaceAll("ä", "ae")
    .replaceAll("ö", "oe")
    .replaceAll("ü", "ue")
    .replaceAll("ß", "ss")
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatAddress(machine: Machine): string {
  const { street, postalCode, city } = machine.address;
  return `${street}, ${postalCode} ${city}`;
}

/** Routenplanung als normaler Link, ohne eingebettete Google-Dienste. */
export function directionsUrl(machine: Machine): string {
  const { lat, lng } = machine.coordinates;
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

export function toMapMarker(machine: Machine) {
  return {
    slug: machine.slug,
    name: machine.name,
    address: formatAddress(machine),
    lat: machine.coordinates.lat,
    lng: machine.coordinates.lng,
    active: machine.status === "aktiv",
  };
}
