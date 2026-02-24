import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl font-bold mb-6">
            Bienvenido a <span className="text-highlight">ShopMVP</span>
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Descubre los mejores productos con la mejor calidad y precios increíbles.
            Tu satisfacción es nuestra prioridad.
          </p>
          <Link
            href="/products"
            className="bg-highlight hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors inline-block"
          >
            Ver Productos
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800">Productos Destacados</h2>
          <Link href="/products" className="text-accent hover:text-highlight font-medium transition-colors">
            Ver todos →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-bold text-lg mb-2">Envío Gratis</h3>
              <p className="text-gray-500">En compras mayores a $100</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-bold text-lg mb-2">Pago Seguro</h3>
              <p className="text-gray-500">Tus datos siempre protegidos</p>
            </div>
            <div className="p-6">
              <div className="text-4xl mb-4">↩️</div>
              <h3 className="font-bold text-lg mb-2">Devoluciones</h3>
              <p className="text-gray-500">30 días para devolver</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
