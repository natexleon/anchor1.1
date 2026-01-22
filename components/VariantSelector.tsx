"use client";

import type { ShopifyVariant } from "../lib/types";
import { classNames } from "../lib/utils";

type VariantSelectorProps = {
  variants: ShopifyVariant[];
  selectedId: string;
  onSelect: (variantId: string) => void;
};

export const VariantSelector = ({
  variants,
  selectedId,
  onSelect
}: VariantSelectorProps) => {
  if (variants.length <= 1) return null;

  return (
    <div className="grid grid-cols-2 gap-1.5 md:flex md:flex-wrap md:gap-2">
      {variants.map((variant) => (
        <button
          key={variant.id}
          type="button"
          onClick={() => onSelect(variant.id)}
          className={classNames(
            "rounded-full border px-2 py-1 text-[10px] uppercase tracking-[0.2em] transition md:px-4 md:py-2.5 md:text-xs md:tracking-[0.3em]",
            selectedId === variant.id
              ? "border-blue/60 bg-blue/10 text-ink font-semibold"
              : "border-gray-300 text-gray-600 hover:border-blue/50 hover:text-gray-900"
          )}
        >
          {variant.title}
        </button>
      ))}
    </div>
  );
};
