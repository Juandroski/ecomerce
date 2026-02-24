"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-6">🛒</div>
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Tu carrito está vacío</h1>
        <p className="text-gray-500 mb-8">Agrega algunos productos para comenzar</p>
        <Link
          href="/products"
          className="bg-accent hover:bg-highlight text-white font-bold py-3 px-8 rounded-full transition-colors"
        >
          Ir a comprar
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Mi Carrito ({totalItems} {totalItems === 1 ? "item" : "items"})
        </h1>
        <button onClick={clearCart} className="text-red-500 hover:text-red-700 text-sm font-medium">
          Vaciar carrito
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="bg-white rounded-xl p-4 shadow flex gap-4">
              <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="96px"
                />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
                <p className="text-highlight font-bold text-lg">${product.price.toFixed(2)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      className="px-3 py-1 hover:bg-gray-100 rounded-l-lg transition-colors"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 font-medium">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      className="px-3 py-1 hover:bg-gray-100 rounded-r-lg transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-red-400 hover:text-red-600 text-sm transition-colors"
                  >
                    Eliminar
                  </button>
                </div>
              </div>
              <div className="text-right font-bold text-gray-800">
                ${(product.price * quantity).toFixed(2)}
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl p-6 shadow h-fit sticky top-20">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Resumen del pedido</h2>
          <div className="space-y-3 mb-4">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Envío</span>
              <span className="text-green-600">{totalPrice >= 100 ? "Gratis" : "$9.99"}</span>
            </div>
            <div className="border-t pt-3 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-highlight">
                ${(totalPrice + (totalPrice >= 100 ? 0 : 9.99)).toFixed(2)}
              </span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="w-full bg-highlight hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors block text-center"
          >
            Proceder al pago
          </Link>
          <Link
            href="/products"
            className="block text-center mt-3 text-accent hover:text-highlight font-medium transition-colors"
          >
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
