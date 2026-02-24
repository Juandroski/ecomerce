"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { ProductWithCategory } from "@/types/product";
import { Button } from "@/components/Button";
import { useCartStore } from "@/lib/stores/cart-store";

interface ProductCardProps {
  product: ProductWithCategory;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isAdding, setIsAdding] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const hasDiscount = product.compareAt && product.compareAt > product.price;
  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.compareAt! - product.price) / product.compareAt!) * 100
      )
    : 0;

  // Formatear precio
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN",
    }).format(price);
  };

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:shadow-lg">
      {/* Badge de descuento */}
      {hasDiscount && (
        <div className="absolute left-2 top-2 z-10 rounded-md bg-destructive px-2 py-1 text-xs font-bold text-destructive-foreground">
          -{discountPercentage}%
        </div>
      )}

      {/* Badge de destacado */}
      {product.featured && (
        <div className="absolute right-2 top-2 z-10 rounded-md bg-primary px-2 py-1 text-xs font-bold text-primary-foreground">
          Destacado
        </div>
      )}

      {/* Imagen del producto */}
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-muted"
      >
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-muted text-muted-foreground">
            Sin imagen
          </div>
        )}
      </Link>

      {/* Información del producto */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {/* Categoría */}
        <span className="text-xs font-medium text-muted-foreground">
          {product.category.name}
        </span>

        {/* Nombre del producto */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="line-clamp-2 text-lg font-semibold text-foreground transition-colors hover:text-primary">
            {product.name}
          </h3>
        </Link>

        {/* Descripción corta */}
        <p className="line-clamp-2 flex-1 text-sm text-muted-foreground">
          {product.description}
        </p>

        {/* Precio */}
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
          {hasDiscount && (
            <span className="text-sm text-muted-foreground line-through">
              {formatPrice(product.compareAt!)}
            </span>
          )}
        </div>

        {/* Stock */}
        {product.stock > 0 ? (
          <p className="text-xs text-muted-foreground">
            {product.stock} disponibles
          </p>
        ) : (
          <p className="text-xs font-semibold text-destructive">Agotado</p>
        )}

        {/* Botón de agregar al carrito */}
        <Button
          variant="primary"
          className="mt-2 w-full"
          disabled={product.stock === 0 || isAdding}
          onClick={async () => {
            setIsAdding(true);
            addItem(product, 1);
            // Feedback visual
            await new Promise((resolve) => setTimeout(resolve, 500));
            setIsAdding(false);
          }}
        >
          {isAdding
            ? "Agregando..."
            : product.stock > 0
              ? "Agregar al carrito"
              : "Agotado"}
        </Button>
      </div>
    </div>
  );
}
