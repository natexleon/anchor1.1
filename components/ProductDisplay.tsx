"use client";

import { useState } from "react";
import Image from "next/image";
import type { ShopifyProduct } from "../lib/types";
import { formatMoney } from "../lib/utils";
import { useCart } from "./CartContext";
import { VariantSelector } from "./VariantSelector";
import { QuantityStepper } from "./QuantityStepper";

type ProductDisplayProps = {
  product: ShopifyProduct;
};

type AccordionItem = {
  title: string;
  content: string;
};

const accordionData: AccordionItem[] = [
  {
    title: "Who it's for",
    content: "Designed for serious lifters who train with cables, pulleys, and machines. Perfect for bodybuilders, powerlifters, and athletes pushing past grip limitations."
  },
  {
    title: "Why it works",
    content: "The metal D-ring design transfers load directly from your grip to the cable, eliminating wrist strain and allowing you to focus on the target muscle. No more awkward wrapping or slipping."
  },
  {
    title: "Shipping + returns",
    content: "Free shipping on orders over $50. Standard delivery: 3-5 business days. 30-day performance guarantee. Easy returns within 30 days of purchase."
  }
];

export const ProductDisplay = ({ product }: ProductDisplayProps) => {
  const { addLine, isLoading } = useCart();
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const selectedImage = product.images?.[selectedImageIndex];
  const selectedVariant = product.variants.find(
    (v) => v.id === selectedVariantId
  ) ?? product.variants[0];
  const price = selectedVariant?.price;

  const handleAddToCart = async () => {
    if (!selectedVariantId) return;
    await addLine(selectedVariantId, quantity);
  };

  const handleBuyNow = async () => {
    if (!selectedVariantId) return;
    const nextCart = await addLine(selectedVariantId, quantity, {
      openDrawer: false
    });
    if (nextCart?.checkoutUrl) {
      window.location.href = nextCart.checkoutUrl;
    }
  };

  const toggleAccordion = (title: string) => {
    setOpenAccordion(openAccordion === title ? null : title);
  };

  if (!product) {
    return null;
  }

  return (
    <section 
      id="buy" 
      className="bg-white py-4 scroll-mt-20 md:bg-tint md:py-14"
      style={{ scrollMarginTop: '5rem' }}
    >
      <div className="mx-auto w-full max-w-[420px] px-5 sm:max-w-2xl sm:px-6 lg:max-w-6xl lg:px-8">
        {/* Mobile: Single column layout */}
        <div className="flex flex-col gap-4 md:grid md:grid-cols-2 md:gap-10">
          {/* Gallery - Full width on mobile */}
          <div className="space-y-2 md:sticky md:top-24 md:self-start md:space-y-4">
            {/* Main Product Image - Smaller aspect ratio on mobile */}
            <div className="relative w-full aspect-[3/4] overflow-hidden rounded-2xl border-2 border-gray-100 bg-gray-50 shadow-lg md:aspect-[4/5] md:rounded-2xl">
              {selectedImage ? (
                <Image
                  src={selectedImage.url}
                  alt={selectedImage.altText || product.title}
                  fill
                  priority={selectedImageIndex === 0}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-mute">
                  No image available
                </div>
              )}
            </div>

            {/* Thumbnail Gallery - Smaller on mobile */}
            {product.images && product.images.length > 1 && (
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-hide md:gap-3 md:overflow-x-visible md:pb-0">
                {product.images.map((image, index) => (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    className={`relative aspect-square w-16 flex-shrink-0 overflow-hidden rounded-lg border-2 transition-all md:w-18 ${
                      selectedImageIndex === index
                        ? "border-blue shadow-md scale-105"
                        : "border-gray-200 opacity-70 hover:opacity-100 hover:border-blue/50"
                    }`}
                    aria-label={`View ${product.title} image ${index + 1}`}
                  >
                    <Image
                      src={image.url}
                      alt={image.altText || `${product.title} - Image ${index + 1}`}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info - Mobile optimized */}
          <div className="flex flex-col md:sticky md:top-24 md:self-start">
            <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm md:rounded-2xl md:p-8">
              {/* Brand label */}
              <p className="text-[8px] font-bold uppercase tracking-[0.4em] text-gray-400 md:text-[10px]">ANCHOR</p>
              
              {/* Product title - Smaller */}
              <h1 className="mt-1 text-[clamp(18px,4.5vw,32px)] font-bold leading-tight tracking-tight text-gray-900 md:mt-3 md:text-2xl lg:text-3xl">
                {product.title}
              </h1>
              
              {/* Rating + Price Row - Smaller */}
              <div className="mt-1.5 flex items-center justify-between md:mt-3">
                <div className="flex items-center gap-1">
                  <div className="flex text-yellow-400">
                    <span className="text-[10px] md:text-sm">★★★★★</span>
                  </div>
                  <span className="text-[9px] font-medium text-gray-600 md:text-xs">(4.9)</span>
                </div>
                {price && (
                  <p className="text-[clamp(16px,4vw,24px)] font-bold text-gray-900 md:text-xl lg:text-2xl">
                    {formatMoney(price.amount, price.currencyCode)}
                  </p>
                )}
              </div>

              {/* 3 Benefit Bullets - Smaller fonts and tighter spacing */}
              <div className="mt-3 space-y-1.5 border-t border-gray-100 pt-3 md:mt-6 md:space-y-3 md:pt-6">
                <div className="flex items-start gap-1.5">
                  <span className="mt-0.5 text-blue text-sm md:text-lg">•</span>
                  <span className="text-[12px] leading-snug text-gray-700 md:text-[15px]">Train past grip failure on cables</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="mt-0.5 text-blue text-sm md:text-lg">•</span>
                  <span className="text-[12px] leading-snug text-gray-700 md:text-[15px]">Stable D-ring connection, no awkward wrapping</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="mt-0.5 text-blue text-sm md:text-lg">•</span>
                  <span className="text-[12px] leading-snug text-gray-700 md:text-[15px]">Built for heavy training and high volume</span>
                </div>
              </div>

              {/* Variant Selector */}
              <div className="mt-2 border-t border-gray-100 pt-2 md:mt-6 md:pt-6">
                <VariantSelector
                  variants={product.variants}
                  selectedId={selectedVariantId}
                  onSelect={setSelectedVariantId}
                />
              </div>

              {/* Quantity Stepper */}
              <div className="mt-2 space-y-0.5 md:mt-6 md:space-y-2">
                <p className="text-[8px] font-semibold uppercase tracking-[0.1em] text-gray-500 md:text-xs">Quantity</p>
                <div className="w-fit">
                  <QuantityStepper quantity={quantity} onChange={setQuantity} />
                </div>
              </div>

              {/* CTAs */}
              <div className="mt-3 space-y-2 border-t border-gray-100 pt-3 md:mt-6 md:space-y-3 md:pt-6">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={isLoading || !selectedVariantId}
                  className="btn-primary w-full text-xs font-bold min-h-[44px] disabled:opacity-50 disabled:cursor-not-allowed md:text-base md:min-h-[52px]"
                >
                  ADD TO CART
                </button>
                
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={isLoading || !selectedVariantId}
                  className="hidden w-full min-h-[52px] disabled:opacity-50 md:btn-outline md:block"
                >
                  BUY NOW
                </button>
                <button
                  type="button"
                  onClick={handleBuyNow}
                  disabled={isLoading || !selectedVariantId}
                  className="w-full text-center text-[10px] font-semibold text-blue underline underline-offset-2 disabled:opacity-50 md:hidden"
                >
                  Buy now
                </button>

                {/* Trust Row - Smaller */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2 text-[9px] text-gray-600 md:gap-4 md:pt-4 md:text-xs">
                  <div className="flex items-center gap-1">
                    <svg className="h-3 w-3 text-green-600 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    <span className="font-medium">Secure checkout</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="h-3 w-3 text-green-600 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium">Fast shipping</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="h-3 w-3 text-green-600 md:h-4 md:w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    <span className="font-medium">30-day returns</span>
                  </div>
                </div>

                {/* Guarantee */}
                <p className="text-[9px] font-semibold text-gray-900 pt-0.5 md:text-xs md:pt-2">
                  ✓ 30-day performance guarantee
                </p>
              </div>

              {/* Accordions - Smaller */}
              <div className="mt-3 space-y-0 border-t border-gray-100 pt-3 md:mt-8 md:space-y-1 md:pt-6">
                {accordionData.map((item) => (
                  <div key={item.title} className="border-b border-gray-50 last:border-b-0 pb-2 last:pb-0 md:pb-4">
                    <button
                      type="button"
                      onClick={() => toggleAccordion(item.title)}
                      className="flex w-full items-center justify-between py-1.5 text-left md:py-3"
                    >
                      <span className="text-[10px] font-semibold text-gray-900 md:text-sm">{item.title}</span>
                      <svg
                        className={`h-3.5 w-3.5 text-gray-400 transition-transform md:h-5 md:w-5 ${
                          openAccordion === item.title ? "rotate-180" : ""
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {openAccordion === item.title && (
                      <p className="pb-1 text-[10px] leading-relaxed text-gray-600 md:pb-2 md:text-sm">
                        {item.content}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
