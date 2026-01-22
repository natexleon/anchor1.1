"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ShopifyProduct } from "../lib/types";
import { useCart } from "./CartContext";
import { formatMoney } from "../lib/utils";

type ProductUpsellProps = {
  mainProduct: ShopifyProduct;
};

const UPSELL_HANDLES = ["anchor-biner"];

export const ProductUpsell = ({ mainProduct }: ProductUpsellProps) => {
  const { addLine, isLoading, cart } = useCart();
  const [upsellProducts, setUpsellProducts] = useState<ShopifyProduct[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  // Fetch upsell products
  useEffect(() => {
    const fetchUpsells = async () => {
      setLoadingProducts(true);
      try {
        const products = await Promise.all(
          UPSELL_HANDLES.map(async (handle) => {
              try {
                const res = await fetch(`/api/products/${handle}`);
                if (res.ok) {
                  return await res.json();
                }
                return null;
              } catch {
                return null;
              }
          })
        );
        const validProducts = products.filter((p): p is ShopifyProduct => p !== null);
        setUpsellProducts(validProducts);
      } catch (error) {
        console.error("[ProductUpsell] Failed to fetch upsell products", error);
      } finally {
        setLoadingProducts(false);
      }
    };

    fetchUpsells();
  }, []);

  const handleAddUpsell = async (product: ShopifyProduct) => {
    const variantId = product.variants[0]?.id;
    if (!variantId) {
      console.error("No variant ID found for product", product.handle);
      return;
    }
    await addLine(variantId, 1, { openDrawer: true });
  };

  // Check if upsell product is already in cart
  const isUpsellInCart = (product: ShopifyProduct) => {
    if (!cart?.lines.length || !product.variants[0]?.id) return false;
    return cart.lines.some(
      (line) => line.merchandise.id === product.variants[0]?.id
    );
  };

  return (
    <section className="bg-gray-50 py-8 border-y border-gray-200">
      <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
        <h3 className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-gray-900 md:text-base">
          Complete the setup
        </h3>
        
        {loadingProducts && (
          <div className="text-sm text-gray-500">Loading upsell products...</div>
        )}

        {!loadingProducts && upsellProducts.length === 0 && (
          <div className="text-sm text-gray-500">
            No upsell products available. (Check console for errors)
          </div>
        )}

        {upsellProducts
          .filter((product) => !isUpsellInCart(product))
          .map((product) => {
            const variant = product.variants[0];

            return (
              <div
                key={product.handle}
                className="flex items-center gap-4 rounded-2xl border-2 border-gray-200 bg-white p-4 shadow-sm transition-all hover:border-blue/50 hover:shadow-md"
              >
                {product.images[0] ? (
                  <div className="relative aspect-square h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200">
                    <Image
                      src={product.images[0].url}
                      alt={product.images[0].altText || product.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <div className="relative aspect-square h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border border-gray-200 bg-gray-100 flex items-center justify-center">
                    <span className="text-xs text-gray-400">No image</span>
                  </div>
                )}
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-gray-900">{product.title}</p>
                  <p className="text-xs font-semibold text-blue">Recommended</p>
                </div>
                
                <div className="flex flex-shrink-0 items-center gap-3">
                  {variant?.price ? (
                    <p className="text-sm font-bold text-gray-900">
                      {formatMoney(variant.price.amount, variant.price.currencyCode)}
                    </p>
                  ) : (
                    <p className="text-sm text-gray-400">Price unavailable</p>
                  )}
                  <button
                    type="button"
                    onClick={() => handleAddUpsell(product)}
                    disabled={isLoading || loadingProducts || !variant?.id}
                    className="rounded-full border-2 border-blue bg-blue px-4 py-2 text-xs font-bold text-white transition hover:bg-blue/90 disabled:opacity-50"
                  >
                    Add
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
};
