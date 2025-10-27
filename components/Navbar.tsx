"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import CartButton from "@/components/CartButton";
import CategoriesDrawer from "@/components/CategoriesDrawer";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/urunler", label: "Ürünler" },
  { href: "/indirimler", label: "İndirimler" },
  { href: "/yeniler", label: "Yeniler" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [catsOpen, setCatsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur border-b">
        <nav className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Sol: logo (büyük) */}
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="NilAccessories" width={40} height={40} className="w-10 h-10 object-contain" />
            <span className="hidden sm:block text-lg font-semibold tracking-tight">NilAccessories</span>
          </Link>

          {/* Orta: menü (desktop) */}
          <ul className="hidden md:flex items-center gap-6 text-sm">
            {NAV.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  className={`hover:text-pink-600 transition ${
                    pathname === i.href ? "text-pink-600 font-medium" : "text-gray-700"
                  }`}
                >
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                onClick={() => setCatsOpen(true)}
                className="rounded-full border px-4 py-1.5 text-sm hover:bg-gray-50"
                aria-label="Kategoriler"
              >
                Kategoriler
              </button>
            </li>
          </ul>

          {/* Sağ: sepet + hamburger */}
          <div className="flex items-center gap-2">
            <CartButton />
            <button
              className="md:hidden p-2 rounded-lg hover:bg-black/5"
              onClick={() => setOpen((s) => !s)}
              aria-label="Menü"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobil menü */}
        <div
          className={`md:hidden bg-white border-t transition-[max-height] overflow-hidden ${
            open ? "max-h-96" : "max-h-0"
          }`}
        >
          <ul className="px-4 py-3 space-y-2">
            {NAV.map((i) => (
              <li key={i.href}>
                <Link
                  href={i.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-2 ${
                    pathname === i.href ? "bg-pink-50 text-pink-600" : "text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <button
                onClick={() => { setOpen(false); setCatsOpen(true); }}
                className="w-full text-left rounded-lg px-3 py-2 text-gray-700 hover:bg-gray-50"
              >
                Kategoriler
              </button>
            </li>
          </ul>
        </div>
      </header>

      {/* Soldan açılan kategori çekmecesi */}
      <CategoriesDrawer open={catsOpen} onClose={() => setCatsOpen(false)} />
    </>
  );
}
