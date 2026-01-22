import { NextResponse } from "next/server";
import { updateCartLine } from "../../../../lib/shopify";
import type { ShopifyCart } from "../../../../lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartId, lineId, quantity } = body;

    if (!cartId || !lineId || quantity === undefined) {
      return NextResponse.json(
        { error: "cartId, lineId, and quantity are required" },
        { status: 400 }
      );
    }

    const cart = await updateCartLine(cartId, lineId, quantity);
    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart update error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update cart" },
      { status: 500 }
    );
  }
}
