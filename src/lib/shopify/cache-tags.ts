// Cache-Tags für `cacheTag` / `revalidateTag`. Der Webhook `/api/revalidate` nutzt dieselben Tags.
export const shopifyTags = {
  products: "shopify:products",
  product: (handle: string) => `shopify:product:${handle}`,
} as const;
