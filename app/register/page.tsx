"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { AlertCircle, Eye, EyeOff } from "lucide-react";
import { AuthLayout } from "@/components/chat/auth/AuthLayout";

type UserRole = "pembeli" | "penjual";
type SellerType = "perorangan" | "perusahaan";

export default function RegisterPage() {
  const [role, setRole] = useState<UserRole>("penjual");
  const [sellerType, setSellerType] = useState<SellerType>("perorangan");

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [businessEntity, setBusinessEntity] = useState("PT");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isCompany = role === "penjual" && sellerType === "perusahaan";

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      return;
    }

    if (isCompany && !companyName.trim()) {
      setError("Nama perusahaan wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      // TODO: Sambungkan ke Supabase Auth signUp + kirim OTP ke email
      // lalu arahkan ke router.push("/verify")
      console.log({
        role,
        sellerType: role === "penjual" ? sellerType : null,
        fullName,
        companyName: isCompany ? companyName : null,
        businessEntity: isCompany ? businessEntity : null,
        email,
        phone,
      });
    } catch {
      setError("Gagal membuat akun. Silakan periksa kembali data Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Daftar Akun
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Buat akun DJKIMarket Anda dalam hitungan detik
          </p>
        </div>

      {/* Pilihan Role */}
        <div className="mt-6 grid grid-cols-2 rounded-xl border border-slate-200 bg-slate-50 p-1">
        {(["pembeli", "penjual"] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setRole(item)}
            className={`rounded-lg py-2 text-sm font-semibold capitalize transition-all ${
              role === item
                ? "border border-blue-200 bg-white text-blue-700 shadow-sm"
                : "text-slate-600 hover:text-gray-900"
            }`}
          >
            {item}
          </button>
        ))}
        </div>

      {/* Pilihan Jenis Penjual */}
        {role === "penjual" && (
          <div className="mt-3 flex justify-center">
          <div className="inline-flex rounded-full border border-slate-200 bg-white p-1">
            {(["perorangan", "perusahaan"] as const).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSellerType(type)}
                className={`rounded-full px-4 py-1 text-xs font-semibold capitalize transition-colors ${
                  sellerType === type
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:text-gray-900"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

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
            placeholder="Masukkan nama lengkap Anda"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        {/* Field Tambahan Khusus Perusahaan */}
        {isCompany && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_110px]">
            <div>
              <label
                htmlFor="companyName"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Nama Perusahaan
              </label>
              <input
                id="companyName"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="Contoh: Metro Properti"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label
                htmlFor="businessEntity"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Bentuk Usaha
              </label>
              <select
                id="businessEntity"
                value={businessEntity}
                onChange={(e) => setBusinessEntity(e.target.value)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600"
              >
                <option value="PT">PT</option>
                <option value="CV">CV</option>
                <option value="Firma">Firma</option>
                <option value="UD">UD</option>
              </select>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@email.com"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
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
              placeholder="0812xxxxxxxx"
              className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-xs font-semibold text-slate-700"
            >
              Password (min. 8 karakter)
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? (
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
              Konfirmasi Password
            </label>
            <div className="relative">
              <input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={() => setShowConfirm((prev) => !prev)}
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

        <button
          type="submit"
          disabled={loading}
          className="mt-2 w-full rounded-xl bg-blue-700 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-800 disabled:opacity-60"
        >
          {loading ? "Mengirim OTP..." : "Daftar & Kirim OTP"}
        </button>

        <p className="text-center text-xs text-slate-600">
          Sudah punya akun?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-700 hover:underline"
          >
            Masuk sekarang
          </Link>
        </p>
        </form>
      </div>
    </AuthLayout>
  );
}