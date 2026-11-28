import "server-only";

import type { ClientResponse } from "@shopify/storefront-api-client";

export class ShopifyError extends Error {
  constructor(
    message: string,
    readonly details?: ClientResponse<unknown>["errors"],
  ) {
    super(message);
    this.name = "ShopifyError";
  }
}

/** Gibt `data` zurück oder wirft bei Netzwerk- oder GraphQL-Fehlern. */
export function unwrap<T>({ data, errors }: ClientResponse<T>): T {
  if (errors) {
    const graphQLMessages = errors.graphQLErrors?.map((error) => error.message).join("; ");
    throw new ShopifyError(graphQLMessages || errors.message || "Unbekannter Shopify-Fehler", errors);
  }
  if (data === undefined) {
    throw new ShopifyError("Shopify hat keine Daten geliefert");
  }
  return data;
}
