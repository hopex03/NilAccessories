"use client";
import React from "react";
import Link from "next/link";

export default function Error({ error }: { error: Error }) {
  console.error(error);
  return (
    <main className="pt-24 min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-3xl font-bold">Bir şeyler ters gitti</h1>
        <p className="mt-4 text-gray-600">Teknik bir sorun oluştu. Lütfen daha sonra tekrar deneyin.</p>
        <Link href="/" className="mt-6 inline-block px-4 py-2 bg-pink-500 text-white rounded-lg">Ana Sayfaya Dön</Link>
      </div>
    </main>
  );
}
