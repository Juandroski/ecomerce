// Tipos para los atributos dinámicos de productos de joyería
export interface JewelryAttributes {
  material?: string; // Ej: "Oro 18k", "Plata 925"
  peso?: string; // Ej: "5.2g"
  piedras?: string[]; // Ej: ["Diamante 0.5ct", "Zafiro 0.3ct"]
  talla?: string; // Ej: "7", "Ajustable"
  acabado?: string; // Ej: "Pulido brillante", "Mate"
  garantia?: string; // Ej: "1 año"
  certificado?: string; // Ej: "GIA", "IGI"
  origen?: string; // Ej: "Italia", "México"
  [key: string]: string | string[] | undefined; // Permite atributos adicionales
}

// Tipo para el producto completo (será reemplazado por el tipo generado de Prisma)
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAt?: number | null;
  stock: number;
  images: string[];
  categoryId: string;
  attributes?: JewelryAttributes | null;
  featured: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Tipo para la categoría
export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  imageUrl?: string | null;
  createdAt: Date;
  updatedAt: Date;
}
