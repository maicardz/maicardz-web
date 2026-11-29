import "server-only";

import type { InventorySource } from "@/lib/inventory/source";
import type { InventorySlot } from "@/lib/machines/types";

// Testdaten, bis der Zugang zur Nayax Lynx API steht.
const slotsByMachine: Record<string, InventorySlot[]> = {
  "demo-1": [
    { slot: "A1", productCode: "P001", productName: "Pokemon Booster", priceCents: 600, stock: 7 },
    { slot: "A2", productCode: "P001", productName: "Pokemon Booster", priceCents: 600, stock: 5 },
    { slot: "A3", productCode: "P002", productName: "Pokemon Blister", priceCents: 1800, stock: 2 },
    { slot: "A4", productCode: "P003", productName: "Pokemon ETB", priceCents: 5500, stock: 1 },
    { slot: "B1", productCode: "P004", productName: "One Piece Booster", priceCents: 650, stock: 0 },
    { slot: "B2", productCode: "P004", productName: "One Piece Booster", priceCents: 650, stock: 4 },
    { slot: "B3", productCode: "P005", productName: "One Piece Starter", priceCents: 1500, stock: 3 },
    { slot: "C1", productCode: "P006", productName: "YGO Booster", priceCents: 450, stock: 9 },
    { slot: "C2", productCode: "P007", productName: "Lorcana Booster", priceCents: 700, stock: 0 },
    { slot: "C3", productCode: "P008", productName: "MTG Play Booster", priceCents: 700, stock: 6 },
    { slot: "D1", productCode: "P009", productName: "Sleeves 100", priceCents: 800, stock: 8 },
    { slot: "D2", productCode: "P010", productName: "Deckbox", priceCents: 500, stock: 4 },
    { slot: "D3", productCode: "P999", productName: "Überraschungspack", priceCents: 1000, stock: 3 },
  ],
};

export const mockInventorySource: InventorySource = {
  async getInventory(nayaxMachineId) {
    return {
      updatedAt: new Date().toISOString(),
      slots: slotsByMachine[nayaxMachineId] ?? [],
      isSample: true,
    };
  },
};
