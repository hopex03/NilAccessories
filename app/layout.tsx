import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CartProvider from "@/components/cart/CartProvider";
import CartDrawer from "@/components/CartDrawer";
import ToastContainer from "@/components/Toast";


export const metadata: Metadata = {
  title: "NilAccessories",
  description: "Zarif takılar - butik e-ticaret",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className="bg-white text-gray-900">
        <CartProvider>
          <Navbar />
          {/* Sayfa içerikleri */}
          <div className="pt-16 min-h-screen">{children}</div>

          {/* Sağdan açılan sepet çekmecesi */}
          <CartDrawer />

          {/* Global toast container */}
          <ToastContainer />

          {/* Alt bilgi */}
          <footer className="bg-white/60 border-t border-pink-200 py-8 text-center text-sm text-gray-700">
            © {new Date().getFullYear()} NilAccessories - Tüm Hakları Saklıdır
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
