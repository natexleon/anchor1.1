"use client";

type QuantityStepperProps = {
  quantity: number;
  onChange: (value: number) => void;
};

export const QuantityStepper = ({ quantity, onChange }: QuantityStepperProps) => (
  <div className="flex items-center rounded-full border border-gray-300 bg-white">
    <button
      type="button"
      onClick={() => onChange(Math.max(1, quantity - 1))}
      className="px-2.5 py-1 text-xs text-gray-600 hover:text-gray-900 md:px-4 md:py-2.5 md:text-sm"
      aria-label="Decrease quantity"
    >
      -
    </button>
    <span className="px-2.5 text-xs min-w-[1.5rem] text-center text-gray-900 md:px-4 md:text-sm md:min-w-[2rem]">{quantity}</span>
    <button
      type="button"
      onClick={() => onChange(quantity + 1)}
      className="px-2.5 py-1 text-xs text-gray-600 hover:text-gray-900 md:px-4 md:py-2.5 md:text-sm"
      aria-label="Increase quantity"
    >
      +
    </button>
  </div>
);
