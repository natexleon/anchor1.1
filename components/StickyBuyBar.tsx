"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { ShopifyProduct } from "../lib/types";
import { useCart } from "./CartContext";
import { formatMoney } from "../lib/utils";
import { VariantSelector } from "./VariantSelector";

type StickyBuyBarProps = {
  product: ShopifyProduct;
};

export const StickyBuyBar = ({ product }: StickyBuyBarProps) => {
  const { addLine, isOpen } = useCart();
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [isMobile, setIsMobile] = useState(false);
  const [ctaInView, setCtaInView] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  // Observe the main CTA button to detect when it's offscreen
  useEffect(() => {
    if (!isMobile) return;

    const findMainCTA = () => {
      const buySection = document.getElementById("buy");
      if (!buySection) return null;
      return buySection.querySelector('button[class*="btn-primary"]') as HTMLButtonElement;
    };

    const setupObserver = () => {
      const mainCTA = findMainCTA();
      if (!mainCTA) {
        setTimeout(setupObserver, 100);
        return;
      }

      const observer = new IntersectionObserver(
        ([entry]) => {
          setCtaInView(entry.isIntersecting);
        },
        {
          rootMargin: "-120px 0px",
          threshold: 0
        }
      );

      observer.observe(mainCTA);
      return () => observer.disconnect();
    };

    const cleanup = setupObserver();
    return cleanup;
  }, [isMobile]);

  const shouldShow = isMobile && !ctaInView && !isOpen;

  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  ) ?? product.variants[0];
  const price = selectedVariant?.price;

  const handleAdd = async () => {
    if (product.variants.length > 1 && !selectedVariantId) {
      setSheetOpen(true);
      return;
    }
    if (selectedVariantId) {
      await addLine(selectedVariantId, 1);
    } else {
      setSheetOpen(true);
    }
  };

  const handleSheetAdd = async () => {
    if (!selectedVariantId) return;
    await addLine(selectedVariantId, 1);
    setSheetOpen(false);
  };

  if (!shouldShow) return null;

  return (
    <>
      <div 
        className="fixed bottom-0 left-0 right-0 z-40 border-t-2 border-gray-200 bg-white/98 backdrop-blur-lg shadow-[0_-4px_20px_rgba(0,0,0,0.1)]"
        style={{ paddingBottom: `max(1rem, env(safe-area-inset-bottom))` }}
      >
        <div className="mx-auto w-full max-w-[420px] px-5">
          <div className="flex items-center gap-3 py-3">
            {/* Thumbnail */}
            <div className="relative aspect-square h-14 w-14 flex-shrink-0 overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-50">
              {product.images[0] ? (
                <Image
                  src={product.images[0].url}
                  alt={product.images[0].altText ?? product.title}
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-[10px] text-gray-400">
                  Image
                </div>
              )}
            </div>
            
            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <p className="truncate text-sm font-bold text-gray-900">{product.title}</p>
              <p className="text-xs font-semibold text-gray-600">
                {price ? formatMoney(price.amount, price.currencyCode) : "--"}
              </p>
            </div>
            
            {/* CTA Button */}
            <button
              type="button"
              onClick={handleAdd}
              className="btn-primary flex-shrink-0 text-xs font-bold min-h-[44px] px-4"
            >
              ADD
            </button>
          </div>
        </div>
      </div>

      {/* Variant Selector Sheet */}
      {sheetOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm md:hidden">
          <div className="w-full max-w-md rounded-t-3xl border-t-4 border-blue bg-white px-6 py-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <p className="text-base font-bold text-gray-900">Choose variant</p>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="text-sm font-semibold text-gray-500 hover:text-gray-900"
              >
                Close
              </button>
            </div>
            <div className="mb-5">
              <VariantSelector
                variants={product.variants}
                selectedId={selectedVariantId}
                onSelect={(id) => {
                  setSelectedVariantId(id);
                }}
              />
            </div>
            <button
              type="button"
              onClick={handleSheetAdd}
              disabled={!selectedVariantId}
              className="btn-primary w-full min-h-[52px] text-base font-bold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ADD TO CART
            </button>
          </div>
        </div>
      )}
    </>
  );
};
