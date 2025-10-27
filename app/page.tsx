"use client";
import Image from "next/image";
import Link from "next/link";
import { getFeatured } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featured = getFeatured(6);
  return (
    <main className="font-sans text-gray-900 min-h-screen pt-20 bg-gradient-to-b from-fuchsia-200 via-pink-100 to-white">
      {/* Hero */}
      <section className="relative w-full h-[60vh] md:h-[70vh]">
        <Image
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38?w=1600&auto=format&fit=crop&q=70"
          alt="NilAccessories Hero"
          fill
          className="object-cover brightness-90"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-white space-y-4 px-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight drop-shadow">
            NilAccessories
          </h1>
          <p className="opacity-90 max-w-2xl mx-auto text-base md:text-lg drop-shadow">
            Günlükten özel güne uzanan zarif takılar.
          </p>
          <Link
            href="/urunler"
            className="bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-600 hover:to-fuchsia-600 transition text-white px-8 py-3 rounded-full text-lg shadow-lg"
          >
            Koleksiyonu Keşfet
          </Link>
        </div>
      </section>

      {/* Featured */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <h3 className="text-3xl font-semibold text-center mb-12 text-gray-800">
          Öne Çıkan Ürünler
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <footer className="bg-white/60 border-t border-pink-200 py-8 text-center text-sm text-gray-700">
        © {new Date().getFullYear()} NilAccessories - Tüm Hakları Saklıdır
      </footer>
    </main>
  );
}
