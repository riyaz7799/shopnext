// ============================================================
// SHOPNEXT — Cart Store (Zustand + localStorage persistence)
// ============================================================

import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import { CartState, CartItem, Product } from "@/types";

// ------------------------------------------------------------
// Cart Store
// ------------------------------------------------------------

export const useCartStore = create<CartState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],
        isOpen: false,

        // ----------------------------------------------------------
        // Add item to cart
        // If item already exists, increment quantity
        // ----------------------------------------------------------
        addItem: (product: Product) => {
          const { items } = get();
          const existingItem = items.find((item) => item.product.id === product.id);

          if (existingItem) {
            set(
              {
                items: items.map((item) =>
                  item.product.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
                ),
              },
              false,
              "cart/addItem"
            );
          } else {
            set(
              { items: [...items, { product, quantity: 1 }] },
              false,
              "cart/addItem"
            );
          }
        },

        // ----------------------------------------------------------
        // Remove item from cart entirely
        // ----------------------------------------------------------
        removeItem: (productId: number) => {
          set(
            {
              items: get().items.filter((item) => item.product.id !== productId),
            },
            false,
            "cart/removeItem"
          );
        },

        // ----------------------------------------------------------
        // Update quantity of a specific item
        // If quantity is 0 or less, remove item
        // ----------------------------------------------------------
        updateQuantity: (productId: number, quantity: number) => {
          if (quantity <= 0) {
            get().removeItem(productId);
            return;
          }
          set(
            {
              items: get().items.map((item) =>
                item.product.id === productId ? { ...item, quantity } : item
              ),
            },
            false,
            "cart/updateQuantity"
          );
        },

        // ----------------------------------------------------------
        // Clear entire cart
        // ----------------------------------------------------------
        clearCart: () => {
          set({ items: [] }, false, "cart/clearCart");
        },

        // ----------------------------------------------------------
        // Toggle cart drawer open/closed
        // ----------------------------------------------------------
        toggleCart: () => {
          set({ isOpen: !get().isOpen }, false, "cart/toggleCart");
        },

        // ----------------------------------------------------------
        // Open cart drawer
        // ----------------------------------------------------------
        openCart: () => {
          set({ isOpen: true }, false, "cart/openCart");
        },

        // ----------------------------------------------------------
        // Close cart drawer
        // ----------------------------------------------------------
        closeCart: () => {
          set({ isOpen: false }, false, "cart/closeCart");
        },

        // ----------------------------------------------------------
        // Computed: Total number of items in cart
        // ----------------------------------------------------------
        getTotalItems: () => {
          return get().items.reduce((total, item) => total + item.quantity, 0);
        },

        // ----------------------------------------------------------
        // Computed: Total price of all items in cart
        // ----------------------------------------------------------
        getTotalPrice: () => {
          return get().items.reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
          );
        },

        // ----------------------------------------------------------
        // Check if product is in cart
        // ----------------------------------------------------------
        isInCart: (productId: number) => {
          return get().items.some((item) => item.product.id === productId);
        },

        // ----------------------------------------------------------
        // Get quantity of a specific item in cart
        // ----------------------------------------------------------
        getItemQuantity: (productId: number) => {
          const item = get().items.find((item) => item.product.id === productId);
          return item ? item.quantity : 0;
        },
      }),
      {
        name: "shopnext-cart",
        storage: createJSONStorage(() => localStorage),
        // Only persist items, not the drawer open state
        partialize: (state) => ({ items: state.items }),
      }
    ),
    { name: "CartStore" }
  )
);

// ------------------------------------------------------------
// Selectors (for optimized re-renders)
// ------------------------------------------------------------

export const selectCartItems = (state: CartState) => state.items;
export const selectCartIsOpen = (state: CartState) => state.isOpen;
export const selectCartTotalItems = (state: CartState) =>
  state.items.reduce((total, item) => total + item.quantity, 0);
export const selectCartTotalPrice = (state: CartState) =>
  state.items.reduce((total, item) => total + item.product.price * item.quantity, 0);
export const selectIsInCart = (productId: number) => (state: CartState) =>
  state.items.some((item) => item.product.id === productId);
export const selectItemQuantity = (productId: number) => (state: CartState) => {
  const item = state.items.find((item) => item.product.id === productId);
  return item ? item.quantity : 0;
};
