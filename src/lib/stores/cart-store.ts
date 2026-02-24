import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Product } from "@prisma/client";
import type { CartState, CartItem } from "@/types/cart";

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      addItem: (product: Product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.id
          );

          if (existingItem) {
            // Si el item ya existe, aumentar la cantidad
            const newQuantity = existingItem.quantity + quantity;

            // Validar que no exceda el stock
            if (newQuantity > product.stock) {
              console.warn("No hay suficiente stock disponible");
              return state;
            }

            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: newQuantity }
                  : item
              ),
            };
          }

          // Si el item no existe, agregarlo
          const newItem: CartItem = {
            id: `${product.id}-${Date.now()}`,
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity,
            image: product.images[0] || "",
            slug: product.slug,
            stock: product.stock,
          };

          return {
            items: [...state.items, newItem],
          };
        });
      },

      removeItem: (productId: string) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      updateQuantity: (productId: string, quantity: number) => {
        set((state) => {
          const item = state.items.find((item) => item.productId === productId);

          // Validar que no exceda el stock
          if (item && quantity > item.stock) {
            console.warn("No hay suficiente stock disponible");
            return state;
          }

          // Si la cantidad es 0 o menor, eliminar el item
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }

          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            ),
          };
        });
      },

      clearCart: () => {
        set({ items: [] });
      },

      toggleCart: () => {
        set((state) => ({ isOpen: !state.isOpen }));
      },

      getTotalItems: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.quantity, 0);
      },

      getTotalPrice: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "cart-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
