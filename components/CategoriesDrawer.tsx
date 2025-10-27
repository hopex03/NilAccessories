"use client";
import Link from "next/link";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import type { Category } from "@/types/product";

const CATS: { key: Category; label: string }[] = [
  { key: "küpe", label: "Küpe" }, { key: "saat", label: "Saat" },
  { key: "toka", label: "Toka" }, { key: "bileklik", label: "Bileklik" },
  { key: "atkı", label: "Atkı" }, { key: "kolye", label: "Kolye" },
  { key: "çanta", label: "Çanta" }, { key: "çorap", label: "Çorap" },
  { key: "anahtarlık", label: "Anahtarlık" }, { key: "kemer", label: "Kemer" }
];

export default function CategoriesDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const classNames = useMemo(() => ({
    backdrop: `absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`,
    panel: `absolute left-0 top-0 h-full w-[84%] sm:w-[360px] bg-white shadow-2xl transition-transform ${
      open ? "translate-x-0" : "-translate-x-full"
    }`
  }), [open]);

  const router = useRouter();

  const go = (key: string) => {
    const url = new URL(window.location.href);
    url.pathname = "/urunler";
    if (key) url.searchParams.set("cat", key);
    else url.searchParams.delete("cat");
    router.replace(url.pathname + url.search);
    onClose();
  };

  return (
    <div className={`fixed inset-0 z-[60] ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div className={classNames.backdrop} onClick={onClose} />
      <aside className={classNames.panel}>
        <header className="h-14 px-5 border-b flex items-center justify-between">
          <h3 className="font-semibold">Kategoriler</h3>
          <button onClick={onClose} className="text-sm text-gray-500 hover:text-gray-700">Kapat</button>
        </header>

        <ul className="p-3 space-y-1">
          {CATS.map((c) => (
            <li key={c.key}>
              <button
                onClick={() => go(c.key)}
                className="w-full text-left block rounded-lg px-4 py-2 hover:bg-gray-50"
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}
