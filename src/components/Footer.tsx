export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-highlight mb-3">ShopMVP</h3>
            <p className="text-gray-400 text-sm">
              Tu tienda online de confianza con los mejores productos al mejor precio.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Enlaces</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="/" className="hover:text-highlight transition-colors">Inicio</a></li>
              <li><a href="/products" className="hover:text-highlight transition-colors">Productos</a></li>
              <li><a href="/cart" className="hover:text-highlight transition-colors">Carrito</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contacto</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>📧 info@shopmvp.com</li>
              <li>📱 +54 11 1234-5678</li>
              <li>📍 Buenos Aires, Argentina</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
          © {new Date().getFullYear()} ShopMVP. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
