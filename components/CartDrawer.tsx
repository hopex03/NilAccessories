"use client";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart/CartProvider";

const TL = (n: number) => "₺" + n.toLocaleString("tr-TR");

export default function CartDrawer() {
  const { isOpen, close, items, inc, dec, remove, total, clear } = useCart();

  return (
    <div className={`fixed inset-0 z-[60] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
      {/* backdrop */}
      <div
        onClick={close}
        className={`absolute inset-0 bg-black/40 transition-opacity ${isOpen ? "opacity-100" : "opacity-0"}`}
      />
      {/* panel */}
      <aside
        className={`absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white shadow-2xl transition-transform
        ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <header className="h-14 px-5 border-b flex items-center justify-between">
          <h3 className="font-semibold">Sepet ({items.reduce((s, i) => s + i.qty, 0)})</h3>
          <button onClick={close} className="text-sm text-gray-500 hover:text-gray-700">Kapat</button>
        </header>

        <div className="p-4 space-y-4 overflow-auto h-[calc(100%-14rem)]">
          {items.length === 0 ? (
            <p className="text-gray-500">Sepetiniz boş.</p>
          ) : (
            items.map((i) => (
              <div key={i.id} className="flex gap-3 border rounded-xl p-3">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={i.image} alt={i.name} fill sizes="80px" className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium leading-tight">{i.name}</div>
                  <div className="text-pink-600 text-sm">{TL(i.price)}</div>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      onClick={() => dec(i.id)}
                      aria-label={`Adet azalt ${i.name}`}
                      className="w-8 h-8 border rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                    >
                      -
                    </button>
                    <span className="w-8 text-center">{i.qty}</span>
                    <button
                      onClick={() => inc(i.id)}
                      aria-label={`Adet artır ${i.name}`}
                      className="w-8 h-8 border rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-300"
                    >
                      +
                    </button>
                    <button
                      onClick={() => remove(i.id)}
                      aria-label={`Kaldır ${i.name}`}
                      className="ml-auto text-xs text-gray-500 hover:text-red-600"
                    >
                      Kaldır
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <footer className="border-t p-4 space-y-3">
          <div className="flex items-center justify-between text-lg font-semibold">
            <span>Toplam</span>
            <span>{TL(total)}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/sepet"
              className="flex-1 inline-flex items-center justify-center border rounded-xl h-11 hover:bg-gray-50"
              onClick={close}
            >
              Sepete Git
            </Link>
            <Link
              href="/checkout"
              className="flex-1 inline-flex items-center justify-center h-11 rounded-xl text-white
                         bg-gradient-to-r from-pink-500 to-fuchsia-500 hover:from-pink-600 hover:to-fuchsia-600"
              onClick={close}
            >
              Siparişi Tamamla
            </Link>
          </div>
          {items.length > 0 && (
            <button onClick={clear} className="w-full text-xs text-gray-500 hover:text-gray-700">
              Sepeti Temizle
            </button>
          )}
        </footer>
      </aside>
    </div>
  );
}
