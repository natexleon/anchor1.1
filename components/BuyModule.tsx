"use client";

import { useMemo, useState } from "react";
import type { ShopifyProduct } from "../lib/types";
import { formatMoney } from "../lib/utils";
import { useCart } from "./CartContext";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { QuantityStepper } from "./QuantityStepper";
import { VariantSelector } from "./VariantSelector";

type BuyModuleProps = {
  product: ShopifyProduct;
};

export const BuyModule = ({ product }: BuyModuleProps) => {
  const { addLine, isLoading } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants[0]?.id ?? ""
  );
  const [selectedImage, setSelectedImage] = useState(product.images[0]);

  const selectedVariant = useMemo(
    () => product.variants.find((variant) => variant.id === selectedVariantId),
    [product.variants, selectedVariantId]
  );

  const price = selectedVariant?.price ?? product.variants[0]?.price;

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

  return (
    <section id="buy" className="section-pad bg-tint flex flex-wrap">
      <div className="mx-auto max-w-6xl space-y-6 sm:space-y-8 md:space-y-10">
        <div>
          <h2 className="section-title text-2xl sm:text-3xl">BUY</h2>
          <div className="section-rule" />
        </div>
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
          {/* Image Gallery Column */}
          <div className="space-y-4">
            {/* Main Product Image */}
            <div className="relative w-full aspect-[4/5] overflow-hidden rounded-2xl border border-line bg-neutral-100 shadow-soft">
            {selectedImage ? (
              <ImagePlaceholder
                src={selectedImage.url}
                alt={selectedImage.altText ?? product.title}
                  priority
              />
            ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-mute">
                Product image
              </div>
            )}
          </div>
            {/* Thumbnail Gallery */}
          {product.images.length > 1 && (
              <div className="flex gap-2 sm:gap-3">
              {product.images.map((image) => (
                <button
                  key={image.id}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                    className={`relative aspect-square w-full max-w-[4rem] overflow-hidden rounded-xl border-2 transition-all sm:max-w-[4.5rem] ${
                      selectedImage?.id === image.id
                        ? "border-blue shadow-soft"
                        : "border-line shadow-soft hover:border-blue/50"
                    }`}
                  aria-label={`View ${product.title} image`}
                >
                  <ImagePlaceholder
                    src={image.url}
                    alt={image.altText ?? product.title}
                  />
                </button>
              ))}
            </div>
          )}
          </div>

          {/* Product Info Column */}
          <div className="flex flex-col">
            <div className="rounded-2xl border border-line bg-paper p-6 shadow-soft sm:rounded-3xl sm:p-8">
              <div className="space-y-3 sm:space-y-4">
              <p className="text-xs uppercase tracking-[0.4em] text-mute">ANCHOR</p>
                <h3 className="text-2xl font-semibold uppercase tracking-[0.2em] leading-tight sm:text-3xl">
                {product.title.toUpperCase()}
              </h3>
                <p className="text-base font-medium text-deep sm:text-lg">
                {price ? formatMoney(price.amount, price.currencyCode) : "--"}
              </p>
                <p className="text-sm leading-relaxed text-mute">{product.description}</p>
            </div>

            <div className="mt-6 space-y-4">
              <VariantSelector
                variants={product.variants}
                selectedId={selectedVariantId}
                onSelect={setSelectedVariantId}
              />
              <QuantityStepper quantity={quantity} onChange={setQuantity} />
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isLoading || !selectedVariantId}
                className="btn-primary w-full disabled:opacity-50"
              >
                ADD TO CART
              </button>
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={isLoading || !selectedVariantId}
                className="btn-outline w-full disabled:opacity-50"
              >
                BUY IT NOW
              </button>
              <p className="text-xs text-mute">
                SECURE CHECKOUT POWERED BY SHOPIFY.
              </p>
              <div className="space-y-1 text-xs text-mute">
                <p>FAST SHIPPING. EASY RETURNS.</p>
                <p>30-DAY GUARANTEE.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
