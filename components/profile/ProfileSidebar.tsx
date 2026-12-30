"use client";

import Link from "next/link";
import { Bot, Lock, LogOut, User } from "lucide-react";

interface ProfileSidebarProps {
  name: string;
  roleLabel: string;
  avatarUrl: string | null;
  activeSection: "info" | "security";
  onSectionChange: (section: "info" | "security") => void;
  onLogout: () => void;
}

export function ProfileSidebar({
  name,
  roleLabel,
  avatarUrl,
  activeSection,
  onSectionChange,
  onLogout,
}: ProfileSidebarProps) {
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      {/* Info Ringkas Pengguna */}
      <div className="flex flex-col items-center pb-5 text-center">
        <div className="relative h-20 w-20">
          {avatarUrl ? (
            <img
              src={avatarUrl}
              alt={name}
              className="h-20 w-20 rounded-full object-cover ring-2 ring-slate-100"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
              {initials}
            </div>
          )}
          <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-[10px] font-bold text-slate-700">
            {initials}
          </span>
        </div>

        <h2 className="mt-3 text-base font-bold text-gray-900">{name}</h2>
        <span className="mt-1.5 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
          {roleLabel}
        </span>
      </div>

      {/* Menu Navigasi */}
      <nav className="space-y-1 border-t border-slate-100 py-4">
        <button
          type="button"
          onClick={() => onSectionChange("info")}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            activeSection === "info"
              ? "border-l-4 border-l-blue-600 bg-blue-50/70 font-semibold text-blue-700"
              : "text-slate-700 hover:bg-slate-50"
          }`}
        >
          <User className="h-4 w-4 shrink-0" />
          Informasi Profil
        </button>

        <button
          type="button"
          onClick={() => onSectionChange("security")}
          className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
            activeSection === "security"
              ? "border-l-4 border-l-blue-600 bg-blue-50/70 font-semibold text-blue-700"
              : "text-slate-700 hover:bg-slate-50"
          }`}
        >
          <Lock className="h-4 w-4 shrink-0" />
          Keamanan & Password
        </button>

        <Link
          href="/seller/ai"
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-blue-700"
        >
          <Bot className="h-4 w-4 shrink-0" />
          Pengaturan Admin AI
        </Link>
      </nav>

      {/* Keluar */}
      <div className="border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={onLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          Keluar
        </button>
      </div>
    </aside>
  );
}