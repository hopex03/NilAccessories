"use client";
import React from "react";

type ToastMsg = { id: string; text: string };

export function showToast(text: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("nil-toast", { detail: { text } }));
}

export default function ToastContainer() {
  const [toasts, setToasts] = React.useState<ToastMsg[]>([]);

  React.useEffect(() => {
    function onToast(e: any) {
      const id = Math.random().toString(36).slice(2, 9);
      const t: ToastMsg = { id, text: e.detail?.text ?? "" };
      setToasts((s) => [...s, t]);
      setTimeout(() => setToasts((s) => s.filter((x) => x.id !== id)), 2000);
    }

    window.addEventListener("nil-toast", onToast as EventListener);
    return () => window.removeEventListener("nil-toast", onToast as EventListener);
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[70] flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          role="status"
          aria-live="polite"
          className="px-4 py-2 rounded-lg bg-black/80 text-white text-sm shadow-lg"
        >
          {t.text}
        </div>
      ))}
    </div>
  );
}
