import { NextResponse } from "next/server";
import { removeCartLine } from "../../../../lib/shopify";
import type { ShopifyCart } from "../../../../lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartId, lineId } = body;

    if (!cartId || !lineId) {
      return NextResponse.json(
        { error: "cartId and lineId are required" },
        { status: 400 }
      );
    }

    const cart = await removeCartLine(cartId, lineId);
    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart remove error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to remove from cart" },
      { status: 500 }
    );
  }
}
