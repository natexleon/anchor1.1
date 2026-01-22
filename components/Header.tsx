"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "./CartContext";

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { cart, openCart } = useCart();
  const cartItemCount = cart?.lines.reduce((sum, line) => sum + line.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white/95 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 md:px-6">
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/anchor-logo.png"
            alt="ANCHOR logo"
            width={32}
            height={32}
            className="h-8 w-8"
          />
          <span className="text-sm font-bold uppercase tracking-[0.3em] text-gray-900">
            ANCHOR
          </span>
        </div>
        
        <div className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-gray-600 md:flex">
          <a className="transition hover:text-blue" href="#solution">
            HOW IT WORKS
          </a>
          <a className="transition hover:text-blue" href="#testimony">
            PROOF
          </a>
          <button
            type="button"
            onClick={openCart}
            className="relative p-2 text-gray-600 transition hover:text-gray-900"
            aria-label="View cart"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartItemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-blue text-xs font-bold text-white">
                {cartItemCount > 9 ? "9+" : cartItemCount}
              </span>
            )}
          </button>
        </div>
        
        <div className="flex items-center gap-3 md:hidden">
          <button
            type="button"
            onClick={openCart}
            className="relative p-2 text-gray-600"
            aria-label="View cart"
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {cartItemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue text-[10px] font-bold text-white">
                {cartItemCount > 9 ? "9+" : cartItemCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`h-0.5 w-6 bg-gray-900 transition-all ${
                mobileMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-gray-900 transition-all ${
                mobileMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 bg-gray-900 transition-all ${
                mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
        
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full border-b border-gray-200 bg-white shadow-lg md:hidden">
            <div className="mx-auto max-w-6xl space-y-1 px-5 py-4">
              <a
                className="block py-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-600 transition hover:text-blue"
                href="#solution"
                onClick={() => setMobileMenuOpen(false)}
              >
                HOW IT WORKS
              </a>
              <a
                className="block py-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-600 transition hover:text-blue"
                href="#testimony"
                onClick={() => setMobileMenuOpen(false)}
              >
                PROOF
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
