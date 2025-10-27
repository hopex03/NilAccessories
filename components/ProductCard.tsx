"use client";
import Image from "next/image";
import Button from "@/components/ui/Button";
import type { Product } from "@/types/product";
import React from "react";
import { useCart } from "@/components/cart/CartProvider";
import { showToast } from "@/components/Toast";

export default function ProductCard({ product }: { product: Product }) {
  const [zoom, setZoom] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);
  const { add } = useCart();

  const handleEnter = () => {
    timerRef.current = window.setTimeout(() => setZoom(true), 3000); // 3s sonra büyüt
  };
  const handleLeave = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = null;
    setZoom(false);
  };

  const onAdd = () => {
    if (product.stock === 0) return;
    add({ id: product.id, name: product.name, price: product.price, image: product.image });
    showToast("Ürün sepete eklendi");
  };

  return (
    <div
      className="group rounded-2xl overflow-hidden shadow-[0_10px_30px_-10px_rgba(147,51,234,.5)] border border-fuchsia-200 bg-gradient-to-b from-purple-50 via-fuchsia-50 to-pink-50 hover:shadow-[0_20px_40px_-12px_rgba(147,51,234,.6)] transition"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <div className="relative">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={600}
          sizes="(min-width:768px) 33vw, 100vw"
          className={`object-cover w-full h-[360px] md:h-[420px] transition-transform duration-500 ease-out ${
            zoom ? "scale-125 cursor-zoom-out" : "scale-100"
          }`}
        />

        {product.stock === 0 && (
          <div className="absolute left-0 top-3 -rotate-12 bg-gray-900 text-white px-3 py-1 text-xs font-semibold">
            Tükendi
          </div>
        )}
      </div>
      <div className="p-5 text-center space-y-2">
        <h4 className="font-semibold text-gray-800 text-lg">{product.name}</h4>
        <p className="text-pink-600 font-medium text-base">₺{product.price.toLocaleString("tr-TR")}</p>
        <Button
          onClick={onAdd}
          aria-label={product.stock === 0 ? "Tükendi" : "Sepete ekle"}
          disabled={product.stock === 0}
          className="mt-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50"
        >
          Sepete Ekle
        </Button>
      </div>
    </div>
  );
}
