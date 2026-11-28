import "server-only";

import { createAdminApiClient, type AdminApiClient } from "@shopify/admin-api-client";

import { SHOPIFY_API_VERSION } from "@/lib/shopify/api-version";
import { requireEnv } from "@/lib/shopify/env";

let client: AdminApiClient | undefined;

/** Admin-API-Client. Nur serverseitig verwenden (Bestand pro Standort, Nayax-Sync). */
export function adminClient(): AdminApiClient {
  client ??= createAdminApiClient({
    storeDomain: requireEnv("SHOPIFY_STORE_DOMAIN"),
    apiVersion: SHOPIFY_API_VERSION,
    accessToken: requireEnv("SHOPIFY_ADMIN_ACCESS_TOKEN"),
    retries: 2,
  });
  return client;
}
