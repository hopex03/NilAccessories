"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { allProducts } from "@/lib/products";
import type { Category } from "@/types/product";

/**
 * Local fallback filterProducts - filters by category and query, and sorts by popularity or price.
 * Keeps loose typing to avoid coupling to a specific remote export shape.
 */
function filterProducts(
  products: any[],
  opts: { category?: Category; q?: string; sort?: "pop" | "priceAsc" | "priceDesc" }
) {
  const { category, q, sort } = opts || {};
  let res = products.slice();

  if (category) {
    res = res.filter((p) => p?.category === category);
  }

  if (q && q.trim() !== "") {
    const tq = q.trim().toLowerCase();
    res = res.filter((p) => {
      const name = (p?.title ?? p?.name ?? "").toString().toLowerCase();
      const desc = (p?.description ?? "").toString().toLowerCase();
      return name.includes(tq) || desc.includes(tq);
    });
  }

  if (sort === "priceAsc") {
    res.sort((a, b) => (Number(a?.price) || 0) - (Number(b?.price) || 0));
  } else if (sort === "priceDesc") {
    res.sort((a, b) => (Number(b?.price) || 0) - (Number(a?.price) || 0));
  } else {
    // "pop" or default: try to sort by popularity if present
    if (res.length > 0 && res[0]?.popularity !== undefined) {
      res.sort((a, b) => (Number(b?.popularity) || 0) - (Number(a?.popularity) || 0));
    }
  }

  return res;
}

/* Kategori pill'leri */
function CategoryPills({
  active,
  onChange,
}: {
  active?: Category;
  onChange: (c?: Category) => void;
}) {
  const CATS: { key: Category; label: string }[] = [
    { key: "küpe", label: "Küpe" },
    { key: "saat", label: "Saat" },
    { key: "toka", label: "Toka" },
    { key: "bileklik", label: "Bileklik" },
    { key: "atkı", label: "Atkı" },
    { key: "kolye", label: "Kolye" },
    { key: "çanta", label: "Çanta" },
    { key: "çorap", label: "Çorap" },
    { key: "anahtarlık", label: "Anahtarlık" },
    { key: "kemer", label: "Kemer" },
  ];

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onChange(undefined)}
        className={`px-4 py-2 rounded-full text-sm border transition whitespace-nowrap ${
          !active
            ? "bg-gray-900 text-white border-gray-900"
            : "bg-white text-gray-700 hover:bg-gray-100"
        }`}
      >
        Hepsi
      </button>

      {CATS.map((c) => (
        <button
          key={c.key}
          onClick={() => onChange(c.key)}
          className={`px-4 py-2 rounded-full text-sm border transition whitespace-nowrap ${
            active === c.key
              ? "bg-gray-900 text-white border-gray-900"
              : "bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          {c.label}
        </button>
      ))}
    </div>
  );
}

export default function ProductsPage() {
  const sp = useSearchParams();
  const initialCat = (sp.get("cat") as Category | null) ?? undefined;

  const router = useRouter();
  const [active, setActive] = React.useState<Category | undefined>(initialCat);
  const [sort, setSort] =
    React.useState<"pop" | "priceAsc" | "priceDesc">("pop");
  const [q, setQ] = React.useState("");

  const list = React.useMemo(() => {
    return filterProducts(allProducts, { category: active, q, sort });
  }, [active, q, sort]);

  // debounce and sync q -> url
  const qRef = React.useRef("");
  React.useEffect(() => {
    const t = setTimeout(() => {
      const url = new URL(window.location.href);
      if (qRef.current) url.searchParams.set("q", qRef.current);
      else url.searchParams.delete("q");
      if (active) url.searchParams.set("cat", active);
      else url.searchParams.delete("cat");
      router.replace(url.pathname + url.search);
    }, 250);
    return () => clearTimeout(t);
  }, [q, active, router]);

  return (
    <main className="bg-gradient-to-b from-fuchsia-200 via-pink-100 to-white text-gray-900 min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Üst başlık + arama & sıralama */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <h1 className="text-2xl font-semibold">Tüm Ürünler</h1>
          <div className="flex items-center gap-3">
            <input
              value={q}
              onChange={(e) => {
                qRef.current = e.target.value;
                setQ(e.target.value);
              }}
              placeholder="Ara: kolye, küpe, saat..."
              className="border rounded-lg px-4 py-2 w-[220px] md:w-[280px] bg-white"
              aria-label="Ara"
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <span className="text-gray-600">Sırala:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                className="border rounded-lg px-3 py-2 bg-white"
              >
                <option value="pop">Popüler</option>
                <option value="priceAsc">Fiyat (Artan)</option>
                <option value="priceDesc">Fiyat (Azalan)</option>
              </select>
            </label>
          </div>
        </div>

        {/* Kategori pill'leri */}
        <CategoryPills active={active} onChange={setActive} />

        {/* Sonuç sayacı */}
        <p className="text-sm text-gray-600 mt-3 mb-6">
          {list.length} ürün bulundu
          {q ? ` • “${q}”` : ""}
          {active ? ` • kategori: ${active}` : ""}
        </p>

        {/* Liste */}
        {list.length === 0 ? (
          <div className="border rounded-2xl p-10 text-center text-gray-600 bg-white/70">
            Hiç sonuç yok. Arama kelimesini veya filtreleri değiştir.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
