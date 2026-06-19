// ============================================================
// SHOPNEXT — UI State Store (Zustand)
// ============================================================

import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { UIState, Toast } from "@/types";
import { generateId } from "@/lib/utils";

export const useUIStore = create<UIState>()(
  devtools(
    (set, get) => ({
      searchQuery: "",
      searchOpen: false,
      mobileMenuOpen: false,
      toasts: [],

      setSearchQuery: (query: string) => {
        set({ searchQuery: query }, false, "ui/setSearchQuery");
      },

      setSearchOpen: (open: boolean) => {
        set({ searchOpen: open }, false, "ui/setSearchOpen");
      },

      setMobileMenuOpen: (open: boolean) => {
        set({ mobileMenuOpen: open }, false, "ui/setMobileMenuOpen");
      },

      addToast: (toast: Omit<Toast, "id">) => {
        const id = generateId("toast");
        const newToast: Toast = { ...toast, id };
        set(
          { toasts: [...get().toasts, newToast] },
          false,
          "ui/addToast"
        );
        // Auto remove after duration
        const duration = toast.duration ?? 4000;
        setTimeout(() => {
          get().removeToast(id);
        }, duration);
      },

      removeToast: (id: string) => {
        set(
          { toasts: get().toasts.filter((t) => t.id !== id) },
          false,
          "ui/removeToast"
        );
      },
    }),
    { name: "UIStore" }
  )
);

// Convenience hook for toasts
export function useToast() {
  const addToast = useUIStore((state) => state.addToast);

  return {
    success: (title: string, description?: string) =>
      addToast({ title, description, type: "success" }),
    error: (title: string, description?: string) =>
      addToast({ title, description, type: "error" }),
    warning: (title: string, description?: string) =>
      addToast({ title, description, type: "warning" }),
    info: (title: string, description?: string) =>
      addToast({ title, description, type: "info" }),
  };
}
