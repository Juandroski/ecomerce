import type { Product, Category } from "@prisma/client";

// Tipo de producto con categoría incluida
export type ProductWithCategory = Product & {
  category: Category;
};

// Tipo para atributos dinámicos de productos (joyería)
export interface JewelryAttributes {
  material?: string;
  peso?: string;
  piedras?: string[];
  talla?: string;
  acabado?: string;
  garantia?: string;
}

// Tipo para el response de la API
export interface ProductsResponse {
  success: boolean;
  data: ProductWithCategory[];
  count: number;
}

export interface CategoriesResponse {
  success: boolean;
  data: (Category & { _count: { products: number } })[];
  count: number;
}
