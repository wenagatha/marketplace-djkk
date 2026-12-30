"use client";

import { FormEvent, useState } from "react";
import { AlertCircle, MoreHorizontal, Paperclip, Send, Smile } from "lucide-react";
import { ChatConversation } from "@/data/chatData";

interface ChatRoomProps {
  conversation: ChatConversation;
  onSendMessage: (text: string) => void;
}

const QUICK_REPLIES = [
  "Masih tersedia?",
  "Bisa survei lokasi?",
  "Minta penjual",
];

export function ChatRoom({ conversation, onSendMessage }: ChatRoomProps) {
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput("");
  };

  return (
    <section className="flex h-full flex-col bg-white">
      {/* Header Chat */}
      <header className="flex items-center justify-between border-b border-slate-200 px-5 py-3.5">
        <div>
          <h2 className="text-base font-bold text-gray-900">
            {conversation.sellerName}
          </h2>
          <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
            <span>{conversation.sellerType}</span>
            {conversation.aiActive ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                Admin AI Aktif
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 font-medium text-slate-600">
                Penjual Aktif
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          aria-label="Opsi percakapan"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
        >
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </header>

      {/* Area Pesan */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/30 p-5">
        {conversation.messages.map((msg) => {
          if (msg.sender === "buyer") {
            return (
              <div key={msg.id} className="flex flex-col items-end">
                <div className="max-w-[75%] rounded-2xl rounded-tr-sm bg-blue-600 px-4 py-2.5 text-sm text-white shadow-sm">
                  {msg.text}
                </div>
                <span className="mt-1 text-[11px] text-slate-400">
                  {msg.time}
                </span>
              </div>
            );
          }

          if (msg.sender === "ai") {
            return (
              <div key={msg.id} className="flex flex-col items-start">
                <div className="max-w-[80%] rounded-2xl rounded-tl-sm border border-emerald-200 bg-emerald-50/70 px-4 py-3 text-sm text-gray-800">
                  <span className="mb-1 inline-block text-xs font-bold text-emerald-700">
                    Admin AI
                  </span>
                  <p className="leading-relaxed">{msg.text}</p>
                </div>
                <span className="mt-1 text-[11px] text-slate-400">
                  {msg.time}
                </span>
              </div>
            );
          }

          if (msg.sender === "system") {
            return (
              <div key={msg.id} className="flex justify-center py-1">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-xs font-medium text-amber-800">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  <span>{msg.text}</span>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex flex-col items-start">
              <div className="max-w-[75%] rounded-2xl rounded-tl-sm border border-slate-200 bg-white px-4 py-2.5 text-sm text-gray-900 shadow-sm">
                {msg.text}
              </div>
              <span className="mt-1 text-[11px] text-slate-400">{msg.time}</span>
            </div>
          );
        })}
      </div>

      {/* Quick Reply & Composer */}
      <div className="border-t border-slate-200 bg-white p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {QUICK_REPLIES.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => onSendMessage(chip)}
              className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            >
              {chip}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="flex flex-1 items-center rounded-xl border border-slate-200 bg-white px-3 py-2 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tulis pesan..."
              className="flex-1 text-sm text-gray-900 outline-none placeholder:text-slate-400"
            />
            <button
              type="button"
              aria-label="Lampirkan file"
              className="ml-2 text-slate-400 hover:text-slate-600"
            >
              <Paperclip className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Emoji"
              className="ml-2 text-slate-400 hover:text-slate-600"
            >
              <Smile className="h-4 w-4" />
            </button>
          </div>

          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Kirim pesan"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </section>
  );
}