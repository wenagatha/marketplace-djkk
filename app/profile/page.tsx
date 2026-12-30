"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  Info,
  Lock,
  Monitor,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { ProfileSidebar } from "@/components/profile/ProfileSidebar";

const INITIAL_USER = {
  fullName: "Budi Santoso",
  phone: "081234567890",
  email: "budi.santoso@email.com",
  emailVerified: true,
  roleLabel: "Penjual · Perorangan",
  avatarUrl: null as string | null,
};

export default function ProfilePage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeSection, setActiveSection] = useState<"info" | "security">("info");
  const [fullName, setFullName] = useState(INITIAL_USER.fullName);
  const [phone, setPhone] = useState(INITIAL_USER.phone);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(
    INITIAL_USER.avatarUrl
  );

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [sessionsRevoked, setSessionsRevoked] = useState(false);

  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleAvatarChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      setMessage({ type: "error", text: "Ukuran foto maksimal 2 MB." });
      return;
    }

    setAvatarUrl(URL.createObjectURL(file));
    setMessage(null);
  };

  const handleReset = () => {
    setFullName(INITIAL_USER.fullName);
    setPhone(INITIAL_USER.phone);
    setAvatarUrl(INITIAL_USER.avatarUrl);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setMessage(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);

    if (newPassword || confirmPassword) {
      if (!currentPassword) {
        setMessage({
          type: "error",
          text: "Masukkan password saat ini untuk mengubah password.",
        });
        return;
      }
      if (newPassword.length < 8) {
        setMessage({
          type: "error",
          text: "Password baru minimal 8 karakter.",
        });
        return;
      }
      if (newPassword !== confirmPassword) {
        setMessage({
          type: "error",
          text: "Konfirmasi password baru tidak cocok.",
        });
        return;
      }
    }

    // TODO: Sambungkan update ke tabel profiles & Supabase Auth updateUser
    setMessage({
      type: "success",
      text: "Perubahan profil berhasil disimpan.",
    });
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const handleLogout = () => {
    // TODO: Panggil supabase.auth.signOut() lalu redirect ke /login
    console.log("Logout");
  };

  const handleRevokeSessions = () => {
    setSessionsRevoked(true);
    setMessage({
      type: "success",
      text: "Permintaan keluar dari perangkat lain telah disiapkan.",
    });
  };

  const scrollToSection = (section: "info" | "security") => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const initials = fullName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const passwordChecks = [
    newPassword.length >= 8,
    /[A-Z]/.test(newPassword),
    /[0-9]/.test(newPassword),
    /[^A-Za-z0-9]/.test(newPassword),
  ];
  const passwordStrength = passwordChecks.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-5 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Beranda
          </Link>
          <span className="mx-1">/</span>
          <span className="font-medium text-slate-700">Profil Saya</span>
        </nav>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar Kiri */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ProfileSidebar
              name={fullName}
              roleLabel={INITIAL_USER.roleLabel}
              avatarUrl={avatarUrl}
              activeSection={activeSection}
              onSectionChange={scrollToSection}
              onLogout={handleLogout}
            />
          </div>

          {/* Form Kanan */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {message && (
              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
                  message.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-rose-200 bg-rose-50 text-rose-700"
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{message.text}</span>
              </div>
            )}

            {/* Card 1: Informasi Profil */}
            {activeSection === "info" && (
              <section
                id="section-info"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
              <h1 className="text-xl font-bold text-gray-900">
                Informasi Profil
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                Perbarui data diri dan informasi kontak Anda
              </p>

              {/* Upload Foto */}
              <div className="mt-6 flex items-center gap-4">
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={fullName}
                    className="h-16 w-16 rounded-full object-cover ring-2 ring-slate-100"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-lg font-bold text-blue-700">
                    {initials}
                  </div>
                )}

                <div>
                  <div className="flex items-center gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg"
                      onChange={handleAvatarChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="rounded-xl border border-blue-600 px-4 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                    >
                      Ubah Foto
                    </button>
                    {avatarUrl && (
                      <button
                        type="button"
                        onClick={() => setAvatarUrl(null)}
                        className="text-xs font-medium text-slate-500 hover:text-rose-600"
                      >
                        Hapus
                      </button>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs text-slate-400">
                    JPG, PNG maks. 2 MB
                  </p>
                </div>
              </div>

              {/* Input Fields */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Nomor Telepon
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Email
                  </label>
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                    <span className="truncate text-sm text-slate-700">
                      {INITIAL_USER.email}
                    </span>
                    <div className="flex shrink-0 items-center gap-1.5">
                      {INITIAL_USER.emailVerified && (
                        <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                          Terverifikasi
                        </span>
                      )}
                      <Lock className="h-3.5 w-3.5 text-slate-400" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Role Akun
                  </label>
                  <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
                    <span className="text-sm text-slate-700">
                      {INITIAL_USER.roleLabel}
                    </span>
                    <Info className="h-4 w-4 shrink-0 text-slate-400" />
                  </div>
                </div>
              </div>
              </section>
            )}

            {/* Card 2: Ubah Password */}
            {activeSection === "security" && (
              <section
                id="section-security"
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Keamanan & Password</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Lindungi akun dengan password kuat dan kelola perangkat yang terhubung.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="currentPassword"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Password Saat Ini
                  </label>
                  <div className="relative">
                    <input
                      id="currentPassword"
                      type={showCurrent ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••••••"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrent((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showCurrent ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="newPassword"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Password Baru
                  </label>
                  <div className="relative">
                    <input
                      id="newPassword"
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Min. 8 karakter"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showNew ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Konfirmasi Password Baru
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Ulangi password baru"
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((p) => !p)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    >
                      {showConfirm ? (
                        <Eye className="h-4 w-4" />
                      ) : (
                        <EyeOff className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {newPassword && (
                <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">Kekuatan password</span>
                    <span className="font-medium text-slate-500">
                      {passwordStrength <= 1
                        ? "Lemah"
                        : passwordStrength === 2
                          ? "Cukup"
                          : passwordStrength === 3
                            ? "Baik"
                            : "Kuat"}
                    </span>
                  </div>
                  <div className="mt-2 grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((level) => (
                      <span
                        key={level}
                        className={`h-1.5 rounded-full ${
                          level <= passwordStrength
                            ? passwordStrength <= 1
                              ? "bg-rose-500"
                              : passwordStrength === 2
                                ? "bg-amber-500"
                                : "bg-emerald-500"
                            : "bg-slate-200"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="mt-3 grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                    {[
                      { label: "Minimal 8 karakter", valid: passwordChecks[0] },
                      { label: "Huruf kapital", valid: passwordChecks[1] },
                      { label: "Angka", valid: passwordChecks[2] },
                      { label: "Karakter khusus", valid: passwordChecks[3] },
                    ].map(({ label, valid }) => (
                      <span
                        key={label}
                        className={`flex items-center gap-1.5 ${
                          valid ? "text-emerald-700" : "text-slate-500"
                        }`}
                      >
                        <Check className="h-3.5 w-3.5" />
                        {label}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 border-t border-slate-100 pt-5">
                <h3 className="text-sm font-semibold text-gray-900">Sesi Aktif</h3>
                <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                      <Monitor className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Perangkat ini
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Sesi aktif saat ini
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                    Aktif
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleRevokeSessions}
                  disabled={sessionsRevoked}
                  className="mt-3 rounded-xl border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sessionsRevoked
                    ? "Permintaan Keluar Terkirim"
                    : "Keluar dari Semua Perangkat Lain"}
                </button>
              </div>
              </section>
            )}

            {/* Tombol Aksi */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}