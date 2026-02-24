// Re-export tipos del carrito
export type { CartItem, CartState } from "./cart";

// Re-export tipos de productos
export type {
  ProductWithCategory,
  JewelryAttributes,
  ProductsResponse,
  CategoriesResponse,
} from "./product";

export interface User {
  id: string;
  email: string;
  name: string;
}
