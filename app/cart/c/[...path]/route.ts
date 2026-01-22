import { NextResponse } from "next/server";

/**
 * Route handler for Shopify Cart API checkout URLs
 * 
 * After the 2024-07 Storefront API update, checkoutUrl returns a path like:
 * /cart/c/[token]?key=[key]
 * 
 * This route catches that path and redirects to Shopify's hosted checkout
 */
export async function GET(
  request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const url = new URL(request.url);
    
    // Extract the cart token and key from the path
    // Path format: /cart/c/[token]?key=[key]
    const cartToken = path[0]; // First segment is the cart token
    const key = url.searchParams.get("key");
    
    if (!cartToken) {
      return NextResponse.json(
        { error: "Invalid cart path" },
        { status: 400 }
      );
    }

    // Get store domain from environment
    const storeDomain = process.env.SHOPIFY_STORE_DOMAIN || 
                       process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
    
    if (!storeDomain) {
      console.error("Missing SHOPIFY_STORE_DOMAIN environment variable");
      return NextResponse.json(
        { error: "Server configuration error" },
        { status: 500 }
      );
    }

    // Construct the Shopify checkout URL
    // For headless storefronts, checkout URLs should go to checkout.shopify.com
    // OR to the myshopify.com domain (which bypasses password protection for checkout)
    
    // Try checkout.shopify.com first (newer approach)
    // Format: https://checkout.shopify.com/[store-id]/checkouts/[token]?key=[key]
    // But we don't have store ID, so use myshopify.com domain
    
    // Format: https://[store].myshopify.com/cart/c/[token]?key=[key]
    // Note: This should bypass password protection as it's a checkout URL
    let checkoutUrl = `https://${storeDomain}/cart/c/${cartToken}`;
    if (key) {
      checkoutUrl += `?key=${key}`;
    }

    console.log("[Checkout] Redirecting to:", checkoutUrl);
    
    // Redirect to Shopify's hosted checkout
    // Use 307 (temporary redirect) to preserve method, but checkout should be GET anyway
    return NextResponse.redirect(checkoutUrl, 307);
  } catch (error) {
    console.error("Checkout redirect error:", error);
    return NextResponse.json(
      { error: "Failed to redirect to checkout" },
      { status: 500 }
    );
  }
}
