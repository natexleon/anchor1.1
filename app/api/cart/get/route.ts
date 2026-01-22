import { NextResponse } from "next/server";
import { getCart } from "../../../../lib/shopify";
import type { ShopifyCart } from "../../../../lib/types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { cartId } = body;

    if (!cartId) {
      return NextResponse.json(
        { error: "cartId is required" },
        { status: 400 }
      );
    }

    const cart = await getCart(cartId);
    if (!cart) {
      return NextResponse.json(
        { error: "Cart not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(cart);
  } catch (error) {
    console.error("Cart get error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to get cart" },
      { status: 500 }
    );
  }
}
