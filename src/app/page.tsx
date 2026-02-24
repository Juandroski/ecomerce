import Link from "next/link";
import { Button } from "@/components/Button";
import { ProductGrid } from "@/components/ProductGrid";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function Home() {
  // Obtener productos destacados
  const featuredProducts = await prisma.product.findMany({
    where: {
      isActive: true,
      featured: true,
    },
    include: {
      category: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: 8,
  });
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="container-padding section-spacing bg-gradient-to-b from-muted/50 to-background">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center space-y-8 text-center">
            <h1 className="text-5xl font-bold text-foreground">
              Joyería Fina de Autor
            </h1>
            <p className="max-w-2xl text-xl text-muted-foreground">
              Piezas únicas creadas con los más altos estándares de calidad.
              Descubre nuestra colección exclusiva de joyería artesanal.
            </p>

            <div className="flex gap-4">
              <Link href="/products">
                <Button variant="primary" size="lg">
                  Ver Catálogo
                </Button>
              </Link>
              <Button variant="outline" size="lg">
                Contáctanos
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="container-padding section-spacing">
          <div className="container mx-auto">
            <div className="mb-12 flex items-center justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground">
                  Productos Destacados
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Descubre nuestras piezas más populares
                </p>
              </div>
              <Link href="/products">
                <Button variant="outline">Ver todos →</Button>
              </Link>
            </div>

            <ProductGrid
              products={featuredProducts}
              emptyMessage="No hay productos destacados disponibles"
            />
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="container-padding bg-primary py-16 text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="mb-4 text-3xl font-bold">
            ¿Necesitas algo personalizado?
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg opacity-90">
            Creamos piezas únicas según tus especificaciones. Contáctanos para
            discutir tu proyecto.
          </p>
          <Button variant="secondary" size="lg">
            Solicitar Diseño Personalizado
          </Button>
        </div>
      </section>
    </div>
  );
}
