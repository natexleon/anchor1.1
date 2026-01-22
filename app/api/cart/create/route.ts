import { NextResponse } from "next/server";
import { createCart } from "../../../../lib/shopify";
import type { ShopifyCart } from "../../../../lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { variantId, quantity } = body;

    if (!variantId || !quantity) {
      return NextResponse.json(
        { error: "variantId and quantity are required" },
        { status: 400 }
      );
    }

    const cart = await createCart(variantId, quantity);
    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart create error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to create cart" },
      { status: 500 }
    );
  }
}
