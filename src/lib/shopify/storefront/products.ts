import "server-only";

import { cacheLife, cacheTag } from "next/cache";

import { shopifyTags } from "@/lib/shopify/cache-tags";
import { unwrap } from "@/lib/shopify/errors";
import { storefrontClient } from "@/lib/shopify/storefront/client";
import type { ProductSortKeys } from "@/lib/shopify/storefront/types/storefront.types";

// `availableForSale` berücksichtigt nur Standorte mit „Online-Bestellungen ausführen“ (Lager),
// nicht die Automaten. Damit zeigt der Shop genau den Online-Bestand.

const PRODUCT_CARD_FRAGMENT = `#graphql
  fragment ProductCard on Product {
    id
    handle
    title
    availableForSale
    featuredImage {
      url
      altText
      width
      height
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
    }
    game: metafield(namespace: "tcg", key: "game") {
      value
    }
    tcgProductType: metafield(namespace: "tcg", key: "product_type") {
      value
    }
  }
`;

const PRODUCTS_QUERY = `#graphql
  query Products($first: Int!, $after: String, $sortKey: ProductSortKeys, $reverse: Boolean)
  @inContext(country: DE, language: DE) {
    products(first: $first, after: $after, sortKey: $sortKey, reverse: $reverse) {
      nodes {
        ...ProductCard
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
`;

const PRODUCT_QUERY = `#graphql
  query Product($handle: String!) @inContext(country: DE, language: DE) {
    product(handle: $handle) {
      ...ProductCard
      descriptionHtml
      seo {
        title
        description
      }
      images(first: 10) {
        nodes {
          url
          altText
          width
          height
        }
      }
      variants(first: 50) {
        nodes {
          id
          title
          availableForSale
          price {
            amount
            currencyCode
          }
          selectedOptions {
            name
            value
          }
        }
      }
      tcgSet: metafield(namespace: "tcg", key: "set") {
        value
      }
      releaseDate: metafield(namespace: "tcg", key: "release_date") {
        value
      }
    }
  }
  ${PRODUCT_CARD_FRAGMENT}
`;

type GetProductsOptions = {
  first?: number;
  after?: string;
  sortKey?: ProductSortKeys;
  reverse?: boolean;
};

export async function getProducts({
  first = 24,
  after,
  sortKey = "CREATED_AT" as ProductSortKeys,
  reverse = true,
}: GetProductsOptions = {}) {
  "use cache";
  cacheLife("hours");
  cacheTag(shopifyTags.products);

  const response = await storefrontClient().request(PRODUCTS_QUERY, {
    variables: { first, after, sortKey, reverse },
  });
  return unwrap(response).products;
}

export async function getProduct(handle: string) {
  "use cache";
  cacheLife("hours");
  cacheTag(shopifyTags.products, shopifyTags.product(handle));

  const response = await storefrontClient().request(PRODUCT_QUERY, {
    variables: { handle },
  });
  return unwrap(response).product;
}
