import data from "@/data/products.json";
import type { Product, Category } from "@/types/product";

export const allProducts: Product[] = data as Product[];

export function getFeatured(count = 6) {
  return allProducts.slice(0, count);
}

export function byCategory(cat?: Category) {
  if (!cat) return allProducts;
  return allProducts.filter(p => p.category === cat);
}