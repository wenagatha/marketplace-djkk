'use client';

import { useState } from 'react';
import { Bot, Send } from 'lucide-react';

interface AdminAiWidgetProps {
  listingTitle: string;
  isProperty: boolean;
  aiActive: boolean;
}

const DEFAULT_PROMPTS = [
  'Apakah stok/unit masih tersedia?',
  'Bisa COD di area ini?',
  'Ada minus atau catatan khusus?',
];

export default function AdminAiWidget({
  listingTitle,
  isProperty,
  aiActive,
}: AdminAiWidgetProps) {
  const [question, setQuestion] = useState('');
  const [reply, setReply] = useState(
    'Halo! Saya Admin AI. Tanyakan spesifikasi sesuai data iklan ini; negosiasi harga atau pertanyaan legalitas akan diteruskan ke penjual.'
  );

  const handleAsk = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setQuestion(trimmed);

    const lower = trimmed.toLowerCase();
    if (lower.includes('nego') || lower.includes('tawar') || lower.includes('harga') || lower.includes('sertifikat') || lower.includes('shm') || lower.includes('legal')) {
      setReply(
        isProperty
          ? 'Admin AI tidak menjamin keabsahan sertifikat atau menyetujui harga. Pertanyaan ini diteruskan ke penjual.'
          : 'Admin AI tidak dapat menyetujui penawaran harga. Pertanyaan ini diteruskan ke penjual.'
      );
      return;
    }

    setReply(
      `Berdasarkan data iklan "${listingTitle}", detail resmi tercantum di spesifikasi. Untuk konfirmasi akhir, silakan lanjut ke ruang Chat Penjual.`
    );
  };

  if (!aiActive) {
    return (
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-600">
        Admin AI sedang nonaktif untuk iklan ini. Pesan akan langsung masuk ke penjual.
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-blue-100 bg-blue-50/60 p-4">
      <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-slate-900">
        <Bot className="h-4 w-4 text-blue-600" />
        Tanya Admin AI (Pratinjau)
      </div>

      <div className="mb-3 flex flex-wrap gap-1.5">
        {DEFAULT_PROMPTS.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => handleAsk(prompt)}
            className="rounded-full border border-blue-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-blue-400 hover:text-blue-600"
          >
            {prompt}
          </button>
        ))}
      </div>

      <div className="mb-3 rounded-lg bg-white p-3 text-xs leading-relaxed text-slate-700 shadow-xs">
        <span className="mr-1.5 rounded bg-emerald-100 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
          Admin AI
        </span>
        {reply}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(question);
          setQuestion('');
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Tulis pertanyaan singkat..."
          className="flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs text-slate-800 outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          aria-label="Kirim pertanyaan ke Admin AI"
          className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-3 py-2 text-white transition hover:bg-blue-700"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </div>
  );
}