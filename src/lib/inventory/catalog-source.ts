import "server-only";

import { catalog } from "@/content/products";
import type { InventorySource } from "@/lib/inventory/source";

/**
 * Sortiment aus src/content/products.ts, solange Nayax nicht angebunden ist.
 * Ohne Fach, Preis und Bestand: Die Seite zeigt dann nur, was es im Automaten gibt.
 */
export const catalogSource: InventorySource = {
  async getInventory() {
    return {
      updatedAt: new Date().toISOString(),
      slots: Object.entries(catalog).map(([productCode, entry]) => ({ productCode, productName: entry.name })),
      live: false,
    };
  },
};
