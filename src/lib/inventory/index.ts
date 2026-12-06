import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { mockInventorySource } from "@/lib/inventory/mock-source";
import { createNayaxSource } from "@/lib/inventory/nayax-source";
import type { InventorySource } from "@/lib/inventory/source";
import type { Inventory } from "@/lib/machines/types";

const token = process.env.NAYAX_API_TOKEN;

const nayaxSource: InventorySource | undefined = token
  ? createNayaxSource({
      token,
      baseUrl: process.env.NAYAX_API_BASE_URL,
      priceUnit: process.env.NAYAX_PRICE_UNIT === "cent" ? "cent" : "euro",
    })
  : undefined;

/**
 * Nayax wird genutzt, sobald ein Token gesetzt ist und der Automat eine echte (numerische) MachineID hat.
 * Sonst liefert die Testquelle Beispieldaten, z. B. für "demo-1" oder lokal ohne Token.
 */
function sourceFor(nayaxMachineId: string): InventorySource {
  return nayaxSource && /^\d+$/.test(nayaxMachineId) ? nayaxSource : mockInventorySource;
}

export const inventoryTag = (nayaxMachineId: string) => `inventory:${nayaxMachineId}`;

/**
 * Bestand eines Automaten, höchstens 5 Minuten alt.
 * Schlägt ein erneuter Abruf fehl, liefert der Cache weiter den letzten Stand.
 */
export async function getInventory(nayaxMachineId: string): Promise<Inventory> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 300, expire: 60 * 60 * 24 });
  cacheTag(inventoryTag(nayaxMachineId));

  return sourceFor(nayaxMachineId).getInventory(nayaxMachineId);
}
