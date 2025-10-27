import type { Product } from "@/types/product";

export interface CartItem {
  id: string;        // product.id
  name: string;      // product.name
  price: number;     // product.price
  image: string;     // product.image
  qty: number;
}

export type AddToCartInput = Product & { qty?: number };
