"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { ChatConversation } from "@/data/chatData";

type FilterTab = "all" | "unread" | "ai";

interface ChatSidebarProps {
  conversations: ChatConversation[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function ChatSidebar({
  conversations,
  selectedId,
  onSelect,
}: ChatSidebarProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");

  const filtered = conversations.filter((conv) => {
    const matchQuery =
      conv.sellerName.toLowerCase().includes(query.toLowerCase()) ||
      conv.listingTitle.toLowerCase().includes(query.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(query.toLowerCase());

    if (!matchQuery) return false;
    if (filter === "unread") return conv.unreadCount > 0;
    if (filter === "ai") return conv.aiActive;
    return true;
  });

  return (
    <aside className="flex h-full flex-col border-r border-slate-200 bg-white">
      <div className="p-4">
        <h1 className="text-lg font-bold text-gray-900">Pesan</h1>

        {/* Search */}
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari pesan atau toko..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-gray-900 outline-none focus:border-blue-600 focus:bg-white"
          />
        </div>

        {/* Filter Chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {(
            [
              { key: "all", label: "Semua" },
              { key: "unread", label: "Belum Dibaca" },
              { key: "ai", label: "Admin AI" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                filter === tab.key
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Daftar Percakapan */}
      <div className="flex-1 divide-y divide-slate-100 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="p-6 text-center text-xs text-slate-500">
            Tidak ada percakapan ditemukan.
          </p>
        ) : (
          filtered.map((conv) => {
            const isActive = conv.id === selectedId;
            return (
              <button
                key={conv.id}
                type="button"
                onClick={() => onSelect(conv.id)}
                className={`flex w-full items-start gap-3 p-4 text-left transition-colors ${
                  isActive
                    ? "border-l-4 border-l-blue-600 bg-blue-50/50"
                    : "hover:bg-slate-50"
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-slate-100 text-xs font-bold text-blue-700">
                  {conv.sellerName.slice(0, 2).toUpperCase()}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <p className="truncate text-sm font-semibold text-gray-900">
                        {conv.sellerName}
                      </p>
                      {conv.aiActive && (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          Admin AI
                        </span>
                      )}
                    </div>
                    <span className="shrink-0 text-[11px] text-slate-400">
                      {conv.lastTime}
                    </span>
                  </div>

                  <div className="mt-1 flex items-center justify-between gap-2">
                    <p className="truncate text-xs text-slate-500">
                      {conv.lastMessage}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="flex h-4 min-w-4 shrink-0 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}