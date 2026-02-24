import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { ProductGrid } from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Productos | E-commerce",
  description: "Explora nuestro catálogo completo de productos",
};

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  // Obtener productos desde la base de datos
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Obtener categorías para filtros
  const categories = await prisma.category.findMany({
    orderBy: {
      name: "asc",
    },
    include: {
      _count: {
        select: {
          products: true,
        },
      },
    },
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="border-b border-border bg-muted/50 py-12">
        <div className="container mx-auto px-4">
          <h1 className="mb-4 text-4xl font-bold text-foreground">
            Nuestros Productos
          </h1>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Descubre nuestra colección exclusiva de joyería fina. Cada pieza es
            única y está diseñada con los más altos estándares de calidad.
          </p>
        </div>
      </section>

      {/* Categorías */}
      <section className="border-b border-border bg-background py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-2">
            <button className="rounded-full border border-primary bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
              Todas ({products.length})
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                className="rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary hover:bg-muted"
              >
                {category.name} ({category._count.products})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid de productos */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <ProductGrid
            products={products}
            emptyMessage="No hay productos disponibles en este momento"
          />
        </div>
      </section>
    </div>
  );
}
