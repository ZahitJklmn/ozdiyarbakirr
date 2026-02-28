"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-neutral-800 px-6 select-none">
        <div className="flex flex-col items-center justify-center min-h-screen bg-neutral-800">
            <div className=" border-neutral-700 border-2 border-dashed px-15 py-15 rounded-xl flex flex-col items-center justify-center">
              <h1 className="text-6xl font-bold text-neutral-300 mb-5">404</h1>
              <p className="text-xl text-neutral-300 mb-6">Sayfa bulunamadı!</p>
              <Link
                href="/"
                className="px-6 py-2 text-xl mt-5 w-50 bg-yellow-400 hover:bg-yellow-500 text-black rounded-lg transition"
              >
                Anasayfaya Dön
              </Link>
            </div>
        </div>
    </div>
  );
}
