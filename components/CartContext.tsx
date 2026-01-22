"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import type { ShopifyCart } from "../lib/types";

type CartContextValue = {
  cart: ShopifyCart | null;
  isOpen: boolean;
  isLoading: boolean;
  openCart: () => void;
  closeCart: () => void;
  addLine: (
    variantId: string,
    quantity: number,
    options?: { openDrawer?: boolean }
  ) => Promise<ShopifyCart | null>;
  updateLine: (lineId: string, quantity: number) => Promise<void>;
  removeLine: (lineId: string) => Promise<void>;
  checkout: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);
const CART_STORAGE_KEY = "anchor_cart_id";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const hydrateCart = async () => {
      const storedId = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!storedId) return;
      try {
        const res = await fetch("/api/cart/get", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cartId: storedId })
        });
        if (res.ok) {
          const existingCart = await res.json();
          setCart(existingCart);
        } else {
          window.localStorage.removeItem(CART_STORAGE_KEY);
        }
      } catch (error) {
        console.error("Failed to hydrate cart", error);
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    };

    hydrateCart();
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addLine = useCallback(
    async (
      variantId: string,
      quantity: number,
      options: { openDrawer?: boolean } = {}
    ) => {
    setIsLoading(true);
    try {
      const currentId = cart?.id ?? window.localStorage.getItem(CART_STORAGE_KEY);
        
        let nextCart: ShopifyCart;
        if (currentId) {
          // Add to existing cart
          const res = await fetch("/api/cart/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              cartId: currentId,
              variantId,
              quantity
            })
          });
          if (!res.ok) {
            const error = await res.json();
            throw new Error(error.error || "Failed to add to cart");
          }
          nextCart = await res.json();
        } else {
          // Create new cart
          const res = await fetch("/api/cart/create", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              variantId,
              quantity
            })
          });
          if (!res.ok) {
            const error = await res.json();
            throw new Error(error.error || "Failed to create cart");
          }
          nextCart = await res.json();
        }

      setCart(nextCart);
      window.localStorage.setItem(CART_STORAGE_KEY, nextCart.id);
      if (options.openDrawer !== false) {
        setIsOpen(true);
      }
      return nextCart;
    } catch (error) {
      console.error("Failed to add line", error);
      return null;
    } finally {
      setIsLoading(false);
    }
  },
    [cart?.id]
  );

  const updateLine = useCallback(
    async (lineId: string, quantity: number) => {
      if (!cart?.id) return;
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart/update", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartId: cart.id,
            lineId,
            quantity
          })
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Failed to update cart");
        }
        const nextCart = await res.json();
        setCart(nextCart);
      } catch (error) {
        console.error("Failed to update line", error);
      } finally {
        setIsLoading(false);
      }
    },
    [cart?.id]
  );

  const removeLine = useCallback(
    async (lineId: string) => {
      if (!cart?.id) return;
      setIsLoading(true);
      try {
        const res = await fetch("/api/cart/remove", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            cartId: cart.id,
            lineId
          })
        });
        if (!res.ok) {
          const error = await res.json();
          throw new Error(error.error || "Failed to remove from cart");
        }
        const nextCart = await res.json();
        setCart(nextCart);
      } catch (error) {
        console.error("Failed to remove line", error);
      } finally {
        setIsLoading(false);
      }
    },
    [cart?.id]
  );

  const checkout = useCallback(() => {
    if (!cart?.checkoutUrl) {
      console.error("No checkout URL available");
      return;
    }

    // Log the checkout URL to debug
    console.log("Checkout URL from Shopify:", cart.checkoutUrl);
    console.log("Full cart:", cart);
    
    // Use the checkoutUrl directly - Shopify should provide the correct URL
    // If it's a relative path (/cart/c/...), our route handler will catch it
    // If it's a full URL, we'll use it directly
    window.location.href = cart.checkoutUrl;
  }, [cart?.checkoutUrl]);

  const value = useMemo(
    () => ({
      cart,
      isOpen,
      isLoading,
      openCart,
      closeCart,
      addLine,
      updateLine,
      removeLine,
      checkout
    }),
    [cart, isOpen, isLoading, openCart, closeCart, addLine, updateLine, removeLine, checkout]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider.");
  }
  return context;
};
