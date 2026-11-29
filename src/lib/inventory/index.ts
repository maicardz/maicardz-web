import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { mockInventorySource } from "@/lib/inventory/mock-source";
import type { InventorySource } from "@/lib/inventory/source";
import type { Inventory } from "@/lib/machines/types";

// Hier wird später die Nayax-Quelle eingesetzt (M3). Die Seiten bleiben unverändert.
const source: InventorySource = mockInventorySource;

export const inventoryTag = (nayaxMachineId: string) => `inventory:${nayaxMachineId}`;

/**
 * Bestand eines Automaten, höchstens 5 Minuten alt.
 * Schlägt der Abruf fehl, liefert der Cache weiter den letzten Stand.
 */
export async function getInventory(nayaxMachineId: string): Promise<Inventory> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 60 * 60 * 24 });
  cacheTag(inventoryTag(nayaxMachineId));

  return source.getInventory(nayaxMachineId);
}
