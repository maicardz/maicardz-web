import type { Inventory } from "@/lib/machines/types";

/** Liefert die Fachbelegung samt Preis und Bestand eines Automaten. */
export interface InventorySource {
  getInventory(nayaxMachineId: string): Promise<Inventory>;
}
