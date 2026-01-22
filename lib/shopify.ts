// lib/shopify.ts
import "server-only";

import type { ShopifyCart, ShopifyProduct, ShopifyVariant, ShopifyImage } from "./types";

type GraphQLResponse<T> = {
  data?: T;
  errors?: Array<{ message: string }>;
};

const getEnv = () => {
  const domain =
    process.env.SHOPIFY_STORE_DOMAIN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;

  // Prefer server-side secret token
  const token =
    process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
    process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  const version =
    process.env.SHOPIFY_API_VERSION ||
    process.env.NEXT_PUBLIC_SHOPIFY_API_VERSION ||
    "2026-01";

  if (!domain) {
    throw new Error(
      "Missing SHOPIFY_STORE_DOMAIN. Use your *.myshopify.com domain (ex: anchor-45453.myshopify.com)."
    );
  }

  return { domain, token, version };
};

const shopifyFetch = async <T,>(
  query: string,
  variables?: Record<string, unknown>
): Promise<T> => {
  const { domain, token, version } = getEnv();

  const url = `https://${domain}/api/${version}/graphql.json`;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // Token is optional because Storefront supports tokenless for essential features
  // (products/collections/search/pages/cart). If you provide a token, it must be valid.
  if (token) headers["X-Shopify-Storefront-Access-Token"] = token;

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text();
    if (res.status === 401) {
      throw new Error(
        `401 Unauthorized from Shopify Storefront API.
Likely causes:
- token is from a different store than ${domain}
- token was rotated/revoked (use the newest private token from Headless channel)
- token is not a Storefront token

Shopify said: ${text}`
      );
    }
    throw new Error(`Shopify API error ${res.status} ${res.statusText}: ${text}`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join(", "));
  }
  if (!json.data) {
    throw new Error("No data returned from Shopify API");
  }

  return json.data;
};

// --- minimal “does my store respond?” test (tokenless-friendly) ---
export const testShopifyConnection = async (): Promise<{ name: string } | null> => {
  try {
    const data = await shopifyFetch<{ shop: { name: string } }>(`
      query {
        shop {
          name
        }
      }
    `);

    return { name: data.shop.name };
  } catch (error) {
    console.error("Shopify connection test failed:", error);
    return null;
  }
};


const imageFragment = `
  id
  url
  altText
  width
  height
`;

const productQuery = `
  query ProductByHandle($handle: String!) {
    productByHandle(handle: $handle) {
      id
      handle
      title
      description
      images(first: 10) {
        nodes { ${imageFragment} }
      }
      variants(first: 10) {
        nodes {
          id
          title
          availableForSale
          price { amount currencyCode }
        }
      }
    }
  }
`;

export const getProductByHandle = async (handle: string): Promise<ShopifyProduct | null> => {
  try {
    const data = await shopifyFetch<{
      productByHandle: {
        id: string;
        handle: string;
        title: string;
        description: string;
        images: { nodes: ShopifyImage[] };
        variants: { nodes: ShopifyVariant[] };
      } | null;
    }>(productQuery, { handle });

    if (!data.productByHandle) return null;

    const p = data.productByHandle;
    return {
      id: p.id,
      handle: p.handle,
      title: p.title,
      description: p.description,
      images: p.images.nodes,
      variants: p.variants.nodes,
    };
  } catch (e) {
    console.error("Failed to fetch product:", e);
    return null;
  }
};

const cartFields = `
  id
  checkoutUrl
  lines(first: 25) {
    nodes {
      id
      quantity
      merchandise {
        ... on ProductVariant {
          id
          title
          product { title }
          image { ${imageFragment} }
        }
      }
      cost {
        totalAmount { amount currencyCode }
      }
    }
  }
  cost {
    subtotalAmount { amount currencyCode }
    totalAmount { amount currencyCode }
    totalTaxAmount { amount currencyCode }
  }
`;

const cartCreateMutation = `
  mutation CartCreate($input: CartInput!) {
    cartCreate(input: $input) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

const cartLinesAddMutation = `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

const cartLinesUpdateMutation = `
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

const cartLinesRemoveMutation = `
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart { ${cartFields} }
      userErrors { field message }
    }
  }
`;

const cartQuery = `
  query Cart($cartId: ID!) {
    cart(id: $cartId) { ${cartFields} }
  }
`;

const normalizeCart = (cart: any): ShopifyCart => {
  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    lines: cart.lines.nodes,
    cost: cart.cost,
  };
};

export const createCart = async (variantId: string, quantity: number): Promise<ShopifyCart> => {
  const data = await shopifyFetch<{
    cartCreate: { cart: any | null; userErrors: Array<{ message: string }> };
  }>(cartCreateMutation, {
    input: { lines: [{ merchandiseId: variantId, quantity }] },
  });

  if (data.cartCreate.userErrors?.length) {
    throw new Error(data.cartCreate.userErrors.map((e) => e.message).join(", "));
  }
  if (!data.cartCreate.cart) throw new Error("Failed to create cart");

  return normalizeCart(data.cartCreate.cart);
};

export const addToCart = async (
  cartId: string,
  variantId: string,
  quantity: number
): Promise<ShopifyCart> => {
  const data = await shopifyFetch<{
    cartLinesAdd: { cart: any | null; userErrors: Array<{ message: string }> };
  }>(cartLinesAddMutation, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });

  if (data.cartLinesAdd.userErrors?.length) {
    throw new Error(data.cartLinesAdd.userErrors.map((e) => e.message).join(", "));
  }
  if (!data.cartLinesAdd.cart) throw new Error("Failed to add to cart");

  return normalizeCart(data.cartLinesAdd.cart);
};

export const updateCartLine = async (
  cartId: string,
  lineId: string,
  quantity: number
): Promise<ShopifyCart> => {
  const data = await shopifyFetch<{
    cartLinesUpdate: { cart: any | null; userErrors: Array<{ message: string }> };
  }>(cartLinesUpdateMutation, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });

  if (data.cartLinesUpdate.userErrors?.length) {
    throw new Error(data.cartLinesUpdate.userErrors.map((e) => e.message).join(", "));
  }
  if (!data.cartLinesUpdate.cart) throw new Error("Failed to update cart line");

  return normalizeCart(data.cartLinesUpdate.cart);
};

export const removeCartLine = async (cartId: string, lineId: string): Promise<ShopifyCart> => {
  const data = await shopifyFetch<{
    cartLinesRemove: { cart: any | null; userErrors: Array<{ message: string }> };
  }>(cartLinesRemoveMutation, {
    cartId,
    lineIds: [lineId],
  });

  if (data.cartLinesRemove.userErrors?.length) {
    throw new Error(data.cartLinesRemove.userErrors.map((e) => e.message).join(", "));
  }
  if (!data.cartLinesRemove.cart) throw new Error("Failed to remove cart line");

  return normalizeCart(data.cartLinesRemove.cart);
};

export const getCart = async (cartId: string): Promise<ShopifyCart | null> => {
  try {
    const data = await shopifyFetch<{ cart: any | null }>(cartQuery, { cartId });
    return data.cart ? normalizeCart(data.cart) : null;
  } catch (e) {
    console.error("Failed to get cart:", e);
    return null;
  }
};
