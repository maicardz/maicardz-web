import { ApiType, shopifyApiProject } from "@shopify/api-codegen-preset";

import { SHOPIFY_API_VERSION } from "./src/lib/shopify/api-version";

// Getrennte Projekte, damit Storefront-Queries nicht gegen das Admin-Schema geprüft werden.
// Schemas kommen über den öffentlichen Proxy von shopify.dev, es braucht keinen Token.
const config = {
  projects: {
    default: shopifyApiProject({
      apiType: ApiType.Storefront,
      apiVersion: SHOPIFY_API_VERSION,
      documents: ["./src/lib/shopify/storefront/**/*.ts", "!./src/lib/shopify/storefront/types/**"],
      outputDir: "./src/lib/shopify/storefront/types",
    }),
    admin: withoutDocumentsAllowed(
      shopifyApiProject({
        apiType: ApiType.Admin,
        apiVersion: SHOPIFY_API_VERSION,
        documents: ["./src/lib/shopify/admin/**/*.ts", "!./src/lib/shopify/admin/types/**"],
        outputDir: "./src/lib/shopify/admin/types",
      }),
    ),
  },
};

// Admin-Queries kommen erst mit den Automaten-Seiten (M2). Bis dahin soll codegen nicht abbrechen.
function withoutDocumentsAllowed<T extends { extensions?: { codegen?: object } }>(project: T): T {
  return {
    ...project,
    extensions: {
      ...project.extensions,
      codegen: { ...project.extensions?.codegen, ignoreNoDocuments: true },
    },
  };
}

export default config;
