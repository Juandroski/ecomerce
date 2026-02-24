"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/stores/cart-store";
import { Button } from "@/components/Button";

export function CartDrawer() {
  const { items, isOpen, toggleCart, removeItem, updateQuantity, clearCart } =
    useCartStore();

  // Calcular totales
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // Formatear precio
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  // Bloquear scroll cuando el drawer está abierto
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 z-50 h-full w-full max-w-md bg-background shadow-xl">
        <div className="flex h-full flex-col">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border p-4">
            <h2 className="text-xl font-bold text-foreground">
              Carrito ({totalItems})
            </h2>
            <button
              onClick={toggleCart}
              className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              aria-label="Cerrar carrito"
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
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                <svg
                  className="h-24 w-24 text-muted-foreground"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Tu carrito está vacío
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Agrega productos para comenzar
                  </p>
                </div>
                <Button variant="primary" onClick={toggleCart}>
                  Continuar comprando
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 rounded-lg border border-border bg-card p-3"
                  >
                    {/* Imagen */}
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={toggleCart}
                      className="relative h-20 w-20 flex-shrink-0 overflow-hidden rounded-md bg-muted"
                    >
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs text-muted-foreground">
                          Sin imagen
                        </div>
                      )}
                    </Link>

                    {/* Info */}
                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={toggleCart}
                          className="font-medium text-foreground hover:text-primary"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm font-semibold text-foreground">
                          {formatPrice(item.price)}
                        </p>
                      </div>

                      {/* Controles de cantidad */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity - 1)
                            }
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted"
                            aria-label="Disminuir cantidad"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-sm font-medium text-foreground">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.productId, item.quantity + 1)
                            }
                            disabled={item.quantity >= item.stock}
                            className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                            aria-label="Aumentar cantidad"
                          >
                            +
                          </button>
                        </div>

                        {/* Botón eliminar */}
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="text-sm text-destructive transition-colors hover:text-destructive/80"
                          aria-label="Eliminar item"
                        >
                          Eliminar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Botón limpiar carrito */}
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="w-full text-sm text-muted-foreground transition-colors hover:text-destructive"
                  >
                    Vaciar carrito
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="border-t border-border bg-muted/30 p-4">
              <div className="mb-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal:</span>
                  <span className="font-medium text-foreground">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Envío:</span>
                  <span className="font-medium text-foreground">
                    Calculado al finalizar
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-2">
                  <span className="text-lg font-bold text-foreground">
                    Total:
                  </span>
                  <span className="text-lg font-bold text-foreground">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Button variant="primary" className="w-full">
                  Proceder al pago
                </Button>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={toggleCart}
                >
                  Continuar comprando
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
