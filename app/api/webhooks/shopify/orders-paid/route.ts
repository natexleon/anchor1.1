import { NextResponse } from "next/server";

// Shopify webhook stub - ready for future implementation
export async function POST(request: Request) {
  // TODO: Implement Shopify webhook signature verification
  // TODO: Implement order processing and commission calculation
  
  // Stub response
  return NextResponse.json({ ok: true, message: "Webhook stub - not implemented" });
}
