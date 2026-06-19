// ============================================================
// SHOPNEXT — Wishlist Store (Zustand + localStorage)
// ============================================================

import { create } from "zustand";
import { persist, createJSONStorage, devtools } from "zustand/middleware";
import { WishlistState, Product } from "@/types";

export const useWishlistStore = create<WishlistState>()(
  devtools(
    persist(
      (set, get) => ({
        items: [],

        addItem: (product: Product) => {
          const { items } = get();
          if (!items.find((p) => p.id === product.id)) {
            set({ items: [...items, product] }, false, "wishlist/addItem");
          }
        },

        removeItem: (productId: number) => {
          set(
            { items: get().items.filter((p) => p.id !== productId) },
            false,
            "wishlist/removeItem"
          );
        },

        toggleItem: (product: Product) => {
          const { items } = get();
          const exists = items.find((p) => p.id === product.id);
          if (exists) {
            set(
              { items: items.filter((p) => p.id !== product.id) },
              false,
              "wishlist/toggleItem"
            );
          } else {
            set({ items: [...items, product] }, false, "wishlist/toggleItem");
          }
        },

        isInWishlist: (productId: number) => {
          return get().items.some((p) => p.id === productId);
        },

        clearWishlist: () => {
          set({ items: [] }, false, "wishlist/clearWishlist");
        },
      }),
      {
        name: "shopnext-wishlist",
        storage: createJSONStorage(() => localStorage),
      }
    ),
    { name: "WishlistStore" }
  )
);

export const selectWishlistItems = (state: WishlistState) => state.items;
export const selectWishlistCount = (state: WishlistState) => state.items.length;
export const selectIsInWishlist = (productId: number) => (state: WishlistState) =>
  state.items.some((p) => p.id === productId);
