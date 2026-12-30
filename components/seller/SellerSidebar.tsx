"use client";

import Link from "next/link";
import { BadgeCheck, Sparkles } from "lucide-react";
import {
  SELLER_PROFILE,
  SellerListingCategory,
  SellerListingStatus,
} from "@/data/sellerData";

type StatusFilter = "all" | SellerListingStatus;
type CategoryFilter = "all" | SellerListingCategory;

interface SellerSidebarProps {
  categoryFilter: CategoryFilter;
  onCategoryChange: (value: CategoryFilter) => void;
  statusFilter: StatusFilter;
  onStatusChange: (value: StatusFilter) => void;
  counts: {
    all: number;
    active: number;
    review: number;
    sold: number;
  };
}

export function SellerSidebar({
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  counts,
}: SellerSidebarProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* Profil Penjual */}
      <div className="flex items-center gap-3 pb-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
          {SELLER_PROFILE.name
            .split(" ")
            .map((w) => w[0])
            .join("")
            .slice(0, 2)}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1">
            <p className="truncate text-sm font-bold text-gray-900">
              {SELLER_PROFILE.name}
            </p>
            <BadgeCheck className="h-4 w-4 shrink-0 text-blue-600" />
          </div>
          <p className="text-xs text-slate-500">{SELLER_PROFILE.type}</p>
        </div>
      </div>

      {/* Filter Kategori */}
      <div className="border-t border-slate-100 py-4">
        <div className="flex rounded-xl border border-slate-200 bg-slate-50 p-1">
          {(
            [
              { key: "all", label: "Semua" },
              { key: "barang", label: "Barang" },
              { key: "properti", label: "Properti" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => onCategoryChange(tab.key)}
              className={`flex-1 rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                categoryFilter === tab.key
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-slate-600 hover:text-gray-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Filter Status */}
      <nav className="space-y-1 border-t border-slate-100 py-4">
        {(
          [
            { key: "all", label: "Semua Iklan", count: counts.all },
            { key: "active", label: "Aktif", count: counts.active },
            {
              key: "review",
              label: "Menunggu Tinjauan",
              count: counts.review,
            },
            { key: "sold", label: "Terjual", count: counts.sold },
          ] as const
        ).map((item) => {
          const isActive = statusFilter === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onStatusChange(item.key)}
              className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-l-4 border-l-blue-600 bg-blue-50/70 font-semibold text-blue-700"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <span>{item.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                  isActive
                    ? "bg-blue-100 text-blue-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {item.count}
              </span>
            </button>
          );
        })}
        </nav>
    </aside>
    );
}