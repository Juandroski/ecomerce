"use client";

import { useCartStore } from "@/lib/stores/cart-store";

export function CartButton() {
  const { items, toggleCart } = useCartStore();

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <button
      onClick={toggleCart}
      className="relative rounded-lg p-2 text-foreground transition-colors hover:bg-muted"
      aria-label="Abrir carrito"
    >
      <svg
        className="h-6 w-6"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
        />
      </svg>

      {/* Badge con cantidad de items */}
      {totalItems > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
          {totalItems > 9 ? "9+" : totalItems}
        </span>
      )}
    </button>
  );
}
