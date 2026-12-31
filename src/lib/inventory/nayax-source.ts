import "server-only";

import type { InventorySource } from "@/lib/inventory/source";
import type { InventorySlot } from "@/lib/machines/types";

/*
 * Nayax Lynx API (Operational), nur lesend.
 * Doku: https://devzone.nayax.com/docs/manage-data-operations/lynx-api/lynx-overview
 *
 * - Produktbelegung: GET /v1/machines/{MachineID}/machineProducts
 * - Bestand:         GET /v1/machines/{MachineID}/pickList  (OnHandStock je Fach)
 * - Produktstamm:    GET /v1/products/{NayaxProductID}       (Name, Standardpreis)
 *
 * Stand 12.12.2026 mit echten Daten:
 * - Preise in Euro (6.5 = 6,50 €). Pro Fach ist `MachinePrice` meist leer, dann gilt
 *   `ProductDefaultRetailPrice` aus dem Produktstamm. Eine Liste aller Produkte gibt es nicht (404),
 *   deshalb ein Abruf pro Produkt.
 * - Die Pickliste ist leer. Der Bestand wird geschätzt: PAR (Füllmenge) minus fehlende Menge
 *   (MissingStockByMDB/-DEX). Stimmt, solange beim Befüllen jedes Fach bis PAR aufgefüllt wird.
 * - Ein Eintrag mit NayaxProductID 0 ist ein Platzhalter ohne Produkt und wird übersprungen.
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

/** Ausschnitt aus `Product` (Lynx), alle Felder können null sein. */
type NayaxProduct = {
  ProductName?: string | null;
  ProductDefaultRetailPrice?: number | null;
  ProductCreditCardPrice?: number | null;
  ProductCashPrice?: number | null;
  ProductPictureURL?: string | null;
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

/**
 * Nayax übernimmt den Dateinamen unverändert in die URL, auch mit Umlauten („pokémon-….png“). `URL` kodiert sie:
 * Next schreibt vorab geladene Bilder in den Link-Header, der nur Latin-1 erlaubt, sonst bricht der Build ab.
 */
function toImageUrl(value?: string | null): string | undefined {
  if (!value || !/^https?:\/\//.test(value) || !URL.canParse(value)) return undefined;
  return new URL(value).href;
}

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
  const defaultPrice = (item?: NayaxProduct) =>
    item?.ProductDefaultRetailPrice ?? item?.ProductCreditCardPrice ?? item?.ProductCashPrice;

  /** Produktstamm je NayaxProductID. Ein fehlgeschlagener Abruf lässt nur Name und Standardpreis weg. */
  async function getProducts(ids: number[]) {
    const entries = await Promise.all(
      ids.map(async (productId) => {
        const product = await get<NayaxProduct>(`/v1/products/${productId}`, { allowNotFound: true }).catch(() => undefined);
        return [productId, product] as const;
      }),
    );
    return new Map(entries);
  }

  return {
    async getInventory(nayaxMachineId) {
      const id = encodeURIComponent(nayaxMachineId);
      const [machineProducts, pickList] = await Promise.all([
        get<NayaxMachineProduct[]>(`/v1/machines/${id}/machineProducts`),
        // Pickliste ist optional: ohne sie wird der Bestand geschätzt.
        get<NayaxPickListItem[]>(`/v1/machines/${id}/pickList`, { allowNotFound: true }).catch(() => undefined),
      ]);

      const assigned = (machineProducts ?? []).filter((product) => product.NayaxProductID);
      const products = await getProducts([...new Set(assigned.map((product) => product.NayaxProductID!))]);

      const pickByMdb = new Map<number, NayaxPickListItem>();
      for (const item of pickList ?? []) {
        if (item.MDBCode != null) pickByMdb.set(item.MDBCode, item);
      }

      const slots: InventorySlot[] = [];
      for (const product of assigned) {
        const productId = product.NayaxProductID!;
        const master = products.get(productId);
        const pick = product.MDBCode != null ? pickByMdb.get(product.MDBCode) : undefined;
        const name =
          master?.ProductName || pick?.ProductName || pick?.DEXProductName || product.DEXProductName || `Produkt ${productId}`;
        const missing = product.MissingStockByMDB ?? product.MissingStockByDEX ?? 0;
        const stock = pick?.OnHandStock ?? (product.PAR != null ? product.PAR - missing : 0);
        const price = firstPrice(product) ?? firstPrice(pick) ?? defaultPrice(master);

        slots.push({
          slot: pick?.SelectionID || String(product.MDBCode ?? product.MachineProductID ?? ""),
          productCode: String(productId),
          productName: name.trim(),
          priceCents: price != null ? toCents(price) : undefined,
          stock: Math.max(0, stock),
          imageUrl: toImageUrl(master?.ProductPictureURL),
        });
      }

      return { updatedAt: new Date().toISOString(), slots, live: true };
    },
  };
}
