import "server-only";

import type { InventorySource } from "@/lib/inventory/source";
import type { InventorySlot } from "@/lib/machines/types";

/*
 * Nayax Lynx API (Operational), nur lesend.
 * Doku: https://devzone.nayax.com/docs/manage-data-operations/lynx-api/lynx-overview
 *
 * - Produktbelegung: GET /v1/machines/{MachineID}/machineProducts
 * - Bestand:         GET /v1/machines/{MachineID}/pickList  (OnHandStock je Fach)
 *
 * Die Pickliste ist die einzige dokumentierte Quelle für den aktuellen Bestand. Fehlt sie,
 * wird der Bestand aus PAR minus fehlender Menge (MissingStockByMDB/-DEX) geschätzt.
 *
 * Noch an echten Daten zu prüfen (siehe `pnpm nayax products <MachineID>`):
 * - Einheit der Preise (Doku sagt nur "double"), einstellbar über NAYAX_PRICE_UNIT
 * - ob `ProductName` in der Pickliste gefüllt ist
 */

const DEFAULT_BASE_URL = "https://lynx.nayax.com/operational";
const TIMEOUT_MS = 10_000;

/** Ausschnitt aus `MachineProduct` (Lynx), alle Felder können null sein. */
type NayaxMachineProduct = {
  MachineProductID?: number | null;
  NayaxProductID?: number | null;
  MDBCode?: number | null;
  PAR?: number | null;
  MachinePrice?: number | null;
  CreditCardPrice?: number | null;
  CashPrice?: number | null;
  RetailPrice?: number | null;
  DEXProductName?: string | null;
  MissingStockByMDB?: number | null;
  MissingStockByDEX?: number | null;
};

/** Ausschnitt aus `PickListItem` (Lynx), alle Felder können null sein. */
type NayaxPickListItem = {
  NayaxProductID?: number | null;
  MDBCode?: number | null;
  SelectionID?: string | null;
  ProductName?: string | null;
  DEXProductName?: string | null;
  OnHandStock?: number | null;
  MissingStock?: number | null;
  PAR?: number | null;
  MachinePrice?: number | null;
  CreditCardPrice?: number | null;
  CashPrice?: number | null;
  RetailPrice?: number | null;
};

type Prices = Pick<NayaxMachineProduct, "MachinePrice" | "CreditCardPrice" | "CashPrice" | "RetailPrice">;

export class NayaxApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = "NayaxApiError";
    this.status = status;
  }
}

export type NayaxConfig = {
  token: string;
  baseUrl?: string;
  /** "euro" (Standard): 6.5 = 6,50 €. "cent": 650 = 6,50 €. */
  priceUnit?: "euro" | "cent";
};

export function createNayaxSource(config: NayaxConfig): InventorySource {
  const baseUrl = (config.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, "");
  const toCents = (value: number) => Math.round(config.priceUnit === "cent" ? value : value * 100);

  async function get<T>(path: string, { allowNotFound = false } = {}): Promise<T | undefined> {
    let response: Response;
    try {
      response = await fetch(`${baseUrl}${path}`, {
        headers: { Authorization: `Bearer ${config.token}`, Accept: "application/json" },
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
    } catch (error) {
      throw new NayaxApiError(`Nayax nicht erreichbar (${path}): ${String(error)}`);
    }
    if (allowNotFound && response.status === 404) return undefined;
    if (!response.ok) {
      throw new NayaxApiError(`Nayax antwortet mit ${response.status} (${path})`, response.status);
    }
    return (await response.json()) as T;
  }

  const firstPrice = (item?: Prices) => item?.MachinePrice ?? item?.CreditCardPrice ?? item?.CashPrice ?? item?.RetailPrice;

  return {
    async getInventory(nayaxMachineId) {
      const id = encodeURIComponent(nayaxMachineId);
      const [machineProducts, pickList] = await Promise.all([
        get<NayaxMachineProduct[]>(`/v1/machines/${id}/machineProducts`),
        // Pickliste ist optional: ohne sie wird der Bestand geschätzt.
        get<NayaxPickListItem[]>(`/v1/machines/${id}/pickList`, { allowNotFound: true }).catch(() => undefined),
      ]);

      const pickByMdb = new Map<number, NayaxPickListItem>();
      for (const item of pickList ?? []) {
        if (item.MDBCode != null) pickByMdb.set(item.MDBCode, item);
      }

      const slots: InventorySlot[] = [];
      for (const product of machineProducts ?? []) {
        if (product.NayaxProductID == null) continue;
        const pick = product.MDBCode != null ? pickByMdb.get(product.MDBCode) : undefined;
        const name = pick?.ProductName || pick?.DEXProductName || product.DEXProductName || `Produkt ${product.NayaxProductID}`;
        const missing = product.MissingStockByMDB ?? product.MissingStockByDEX ?? 0;
        const stock = pick?.OnHandStock ?? (product.PAR != null ? product.PAR - missing : 0);

        slots.push({
          slot: pick?.SelectionID || String(product.MDBCode ?? product.MachineProductID ?? ""),
          productCode: String(product.NayaxProductID),
          productName: name.trim(),
          priceCents: toCents(firstPrice(product) ?? firstPrice(pick) ?? 0),
          stock: Math.max(0, stock),
        });
      }

      return { updatedAt: new Date().toISOString(), slots, live: true };
    },
  };
}
