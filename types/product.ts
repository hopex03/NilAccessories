export type Category =
  | "küpe" | "saat" | "toka" | "bileklik" | "atkı" | "kolye"
  | "çanta" | "çorap" | "anahtarlık" | "kemer";

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  rating: number;
  stock: number;
  image: string;
}
