import { NextResponse } from "next/server";
import { addToCart } from "../../../../lib/shopify";
import type { ShopifyCart } from "../../../../lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartId, variantId, quantity } = body;

    if (!cartId || !variantId || !quantity) {
      return NextResponse.json(
        { error: "cartId, variantId, and quantity are required" },
        { status: 400 }
      );
    }

    const cart = await addToCart(cartId, variantId, quantity);
    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart add error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to add to cart" },
      { status: 500 }
    );
  }
}
