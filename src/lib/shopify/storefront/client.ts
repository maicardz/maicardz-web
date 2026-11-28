import "server-only";

import { createStorefrontApiClient, type StorefrontApiClient } from "@shopify/storefront-api-client";

import { SHOPIFY_API_VERSION } from "@/lib/shopify/api-version";
import { requireEnv } from "@/lib/shopify/env";

let client: StorefrontApiClient | undefined;

/** Storefront-API-Client mit privatem Token. Nur serverseitig verwenden. */
export function storefrontClient(): StorefrontApiClient {
  client ??= createStorefrontApiClient({
    storeDomain: requireEnv("SHOPIFY_STORE_DOMAIN"),
    apiVersion: SHOPIFY_API_VERSION,
    privateAccessToken: requireEnv("SHOPIFY_STOREFRONT_PRIVATE_TOKEN"),
    clientName: "maicardz-web",
    retries: 2,
  });
  return client;
}
