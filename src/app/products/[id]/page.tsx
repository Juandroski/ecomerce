"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h1>
        <Link href="/products" className="text-accent hover:text-highlight">
          ← Volver a productos
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link href="/products" className="text-accent hover:text-highlight mb-6 inline-block">
        ← Volver a productos
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <div className="relative h-96 bg-gray-100 rounded-xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Details */}
        <div className="flex flex-col">
          <span className="text-sm font-medium text-accent bg-blue-50 px-3 py-1 rounded-full w-fit mb-3">
            {product.category}
          </span>
          <h1 className="text-3xl font-bold text-gray-800 mb-3">{product.name}</h1>

          <div className="flex items-center mb-4">
            <div className="flex text-yellow-400 text-xl">
              {"★".repeat(Math.floor(product.rating))}
              {"☆".repeat(5 - Math.floor(product.rating))}
            </div>
            <span className="text-gray-500 ml-2">({product.reviews} reseñas)</span>
          </div>

          <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

          <div className="text-4xl font-bold text-highlight mb-6">
            ${product.price.toFixed(2)}
          </div>

          <div className="text-sm text-gray-500 mb-6">
            {product.stock > 0 ? (
              <span className="text-green-600 font-medium">✓ En stock ({product.stock} unidades)</span>
            ) : (
              <span className="text-red-500 font-medium">✗ Sin stock</span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className={`py-3 px-8 rounded-xl font-bold text-white text-lg transition-all ${
              added
                ? "bg-green-500"
                : product.stock === 0
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-accent hover:bg-highlight"
            }`}
          >
            {added ? "✓ Agregado al carrito" : "Agregar al carrito"}
          </button>

          <Link
            href="/cart"
            className="text-center mt-3 text-accent hover:text-highlight font-medium transition-colors"
          >
            Ver carrito →
          </Link>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Productos relacionados</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="bg-white rounded-xl p-4 shadow hover:shadow-md transition-shadow">
                <div className="relative h-32 mb-3 bg-gray-100 rounded-lg overflow-hidden">
                  <Image src={p.image} alt={p.name} fill className="object-cover" sizes="33vw" />
                </div>
                <h3 className="font-medium text-gray-800 line-clamp-1">{p.name}</h3>
                <p className="text-highlight font-bold">${p.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
