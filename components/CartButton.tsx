"use client";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";

// DİKKAT: default export, obje değil fonksiyon!
export default function CartButton() {
  const { count, open } = useCart();

  return (
    <button
      onClick={open}
      aria-label="Sepet"
      className="relative p-2 rounded-full hover:bg-black/5 transition"
    >
      <ShoppingBag className="w-6 h-6" />
      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[20px] h-5 rounded-full bg-pink-500 text-white text-xs px-1.5 flex items-center justify-center">
          {count}
        </span>
      )}
    </button>
  );
}
