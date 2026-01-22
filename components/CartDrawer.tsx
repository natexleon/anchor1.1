"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useCart } from "./CartContext";
import { formatMoney } from "../lib/utils";
import { ImagePlaceholder } from "./ImagePlaceholder";
import type { ShopifyProduct } from "../lib/types";

const UPSELL_PRODUCT_HANDLE = "anchor-biner";

export const CartDrawer = () => {
  const { cart, isOpen, closeCart, updateLine, removeLine, addLine, isLoading, checkout } =
    useCart();
  const [upsellProduct, setUpsellProduct] = useState<ShopifyProduct | null>(null);
  const [upsellLoading, setUpsellLoading] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeCart();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
    }
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeCart]);

  // Fetch upsell product when drawer opens and cart has items
  useEffect(() => {
    if (isOpen && cart?.lines.length) {
      setUpsellLoading(true);
      fetch(`/api/products/${UPSELL_PRODUCT_HANDLE}`)
        .then((res) => {
          if (res.ok) {
            return res.json();
          }
          return null;
        })
        .then((product) => {
          setUpsellProduct(product || null);
        })
        .catch(() => {
          setUpsellProduct(null);
        })
        .finally(() => {
          setUpsellLoading(false);
        });
    } else {
      setUpsellProduct(null);
    }
  }, [isOpen, cart?.lines.length]);

  const subtotal =
    cart?.cost.subtotalAmount &&
    formatMoney(
      cart.cost.subtotalAmount.amount,
      cart.cost.subtotalAmount.currencyCode
    );

  const handleUpsellAdd = async () => {
    if (!upsellProduct?.variants[0]?.id) return;
    await addLine(upsellProduct.variants[0].id, 1);
  };

  // Check if upsell product is already in cart
  const isUpsellInCart = upsellProduct
    ? cart?.lines.some(
        (line) => line.merchandise.id === upsellProduct.variants[0]?.id
      )
    : false;

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 transition ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div
        className="absolute inset-0 bg-black/20"
        onClick={closeCart}
        role="button"
        tabIndex={-1}
        aria-label="Close cart overlay"
      />
      <aside className="absolute right-0 top-0 h-full w-full max-w-md border-l border-line bg-paper p-4 shadow-lift backdrop-blur sm:p-6 flex flex-col">
        <div className="flex items-center justify-between flex-shrink-0">
          <h2 className="text-lg font-semibold uppercase tracking-[0.3em]">
            CART
          </h2>
          <button
            onClick={closeCart}
            className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-[0.3em] text-mute hover:text-ink"
          >
            CLOSE
          </button>
        </div>

        <div className="mt-4 space-y-4 overflow-y-auto pr-2 sm:mt-6 sm:space-y-6 flex-1">
          {!cart?.lines.length && (
            <p className="text-sm text-mute">Your cart is empty.</p>
          )}
          {cart?.lines.map((line) => (
            <div key={line.id} className="flex gap-3 sm:gap-4">
              <div className="h-16 w-16 flex-shrink-0 sm:h-20 sm:w-20">
                {line.merchandise.image?.url ? (
                  <ImagePlaceholder
                    src={line.merchandise.image.url}
                    alt={line.merchandise.image.altText ?? line.merchandise.title}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-xl border border-line text-xs text-mute">
                    No image
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {line.merchandise.product.title}
                </p>
                <p className="text-xs text-mute truncate">{line.merchandise.title}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2 sm:mt-3 sm:gap-3">
                  <div className="flex items-center rounded-full border border-line">
                    <button
                      type="button"
                      onClick={() => updateLine(line.id, Math.max(1, line.quantity - 1))}
                      className="px-2 py-1 text-xs text-mute hover:text-ink"
                      aria-label="Decrease quantity"
                    >
                      -
                    </button>
                    <span className="px-2 text-xs">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => updateLine(line.id, line.quantity + 1)}
                      className="px-2 py-1 text-xs text-mute hover:text-ink"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeLine(line.id)}
                    className="text-xs uppercase tracking-[0.3em] text-mute hover:text-ink"
                  >
                    REMOVE
                  </button>
                </div>
              </div>
              <div className="text-sm flex-shrink-0">
                {formatMoney(line.cost.totalAmount.amount, line.cost.totalAmount.currencyCode)}
              </div>
            </div>
          ))}

          {/* Upsell Module */}
          {cart?.lines.length && upsellProduct && !isUpsellInCart && (
            <div className="border-t border-line pt-6 mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] mb-3">
                Complete the setup
              </h3>
              <div className="flex gap-3 rounded-xl border border-line bg-tint p-3">
                {upsellProduct.images[0] && (
                  <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={upsellProduct.images[0].url}
                      alt={upsellProduct.images[0].altText || upsellProduct.title}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{upsellProduct.title}</p>
                  {upsellProduct.variants[0]?.price && (
                    <p className="text-xs text-mute mt-0.5">
                      {formatMoney(
                        upsellProduct.variants[0].price.amount,
                        upsellProduct.variants[0].price.currencyCode
                      )}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleUpsellAdd}
                  disabled={isLoading || upsellLoading}
                  className="btn-compact flex-shrink-0 disabled:opacity-50"
                >
                  ADD
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 border-t border-line pt-6 flex-shrink-0">
          <div className="flex items-center justify-between text-sm">
            <span className="text-mute">Subtotal</span>
            <span>{subtotal ?? "--"}</span>
          </div>
          <div className="flex flex-col gap-3 mt-6">
            <button
              type="button"
              onClick={checkout}
              className="btn-primary w-full"
              disabled={!cart?.checkoutUrl || isLoading}
            >
              CHECKOUT
            </button>
            <button
              type="button"
              onClick={closeCart}
              className="btn-outline w-full"
            >
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
};
