"use client";

import Link from "next/link";
import { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

export function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      <div className="mx-auto grid min-h-screen max-w-7xl grid-cols-1 lg:grid-cols-2">
        {/* Kolom Kiri: Form */}
        <div className="flex flex-col px-6 py-8 sm:px-12 lg:px-16">
          <Link href="/" className="inline-flex w-fit items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-700 text-sm font-bold text-white shadow-sm">
              DJ
            </span>
            <span className="text-lg font-bold tracking-tight text-gray-900">
              DJKI<span className="text-blue-700">Market</span>
            </span>
          </Link>

          <div className="mx-auto my-auto w-full max-w-md py-10">
            {children}
          </div>
        </div>

        {/* Kolom Kanan: Panel Visual */}
        <div className="hidden p-6 lg:block">
          <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600 p-10 text-white shadow-lg">
            {/* Dekorasi gelombang kaca halus */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-16 h-96 w-96 rounded-full bg-indigo-300/20 blur-3xl" />
            <div className="pointer-events-none absolute bottom-16 right-8 h-64 w-64 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm" />

            <div className="relative z-10 max-w-md">
              <h2 className="text-4xl font-bold leading-tight tracking-tight">
                Jual Beli Lebih Cepat
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100">
                Temukan barang dan properti pilihanmu, dan biarkan Admin AI
                membantu menjawab pertanyaan pembeli secara otomatis.
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap gap-2.5">
              {["Admin AI Aktif", "Barang & Properti", "Transaksi Langsung"].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-md"
                  >
                    {item === "Admin AI Aktif" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                    )}
                    {item}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}