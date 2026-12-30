"use client";

import { ChangeEvent, FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { AlertCircle, Bot, Camera, CheckCircle2, X } from "lucide-react";
import Navbar from "@/components/Navbar";
import { ListingPreviewCard } from "@/components/seller/ListingPreviewCard";

const CATEGORIES = [
  "Elektronik & Gadget",
  "Komputer & Aksesori",
  "Kendaraan & Onderdil",
  "Rumah Tangga",
  "Fashion",
  "Hobi & Olahraga",
  "Buku & Alat Tulis",
  "Bayi & Anak",
  "Properti",
  "Lainnya",
];

const SUB_CATEGORIES: Record<string, string[]> = {
  "Elektronik & Gadget": [
    "Smartphone & HP",
    "Tablet",
    "Audio & Sound",
    "Kamera & Aksesori",
    "Smartwatch & Wearables",
    "Aksesori Gadget",
  ],
  "Komputer & Aksesori": [
    "Laptop",
    "PC Rakitan",
    "Monitor",
    "Keyboard & Mouse",
    "Komponen PC",
  ],
  "Kendaraan & Onderdil": [
    "Mobil",
    "Motor",
    "Suku Cadang",
    "Aksesori Kendaraan",
  ],
  "Rumah Tangga": [
    "Sofa & Kursi",
    "Meja & Lemari",
    "Elektronik Rumah",
    "Dekorasi",
  ],
  Fashion: ["Pakaian", "Sepatu", "Tas", "Aksesoris"],
  "Hobi & Olahraga": ["Sepeda", "Fitness", "Mainan Koleksi", "Alat Musik"],
  "Buku & Alat Tulis": ["Buku", "Alat Tulis", "Majalah", "Perlengkapan Kantor"],
  "Bayi & Anak": ["Pakaian Anak", "Mainan", "Perlengkapan Tidur", "Perlengkapan Makan"],
  Properti: ["Rumah", "Apartemen", "Tanah", "Ruko", "Kos"],
  Lainnya: ["Barang Umum", "Jasa", "Koleksi", "Lainnya"],
};

const LOCATIONS = [
  "Jakarta Selatan",
  "Jakarta Pusat",
  "Jakarta Barat",
  "Jakarta Timur",
  "Jakarta Utara",
  "Tangerang",
  "Bekasi",
  "Depok",
  "Bandung",
  "Surabaya",
  "Yogyakarta",
];

const PROPERTY_TYPES = ["Rumah", "Apartemen", "Tanah", "Ruko", "Kos"];
const CERTIFICATES = ["SHM", "HGB", "Lainnya"];
const MAX_PHOTOS = 8;
const MAX_PHOTO_SIZE = 5 * 1024 * 1024; // 5 MB

interface UploadedPhoto {
  id: string;
  file: File;
  previewUrl: string;
}

export default function NewListingPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [photos, setPhotos] = useState<UploadedPhoto[]>([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Elektronik & Gadget");
  const [subCategory, setSubCategory] = useState(
    SUB_CATEGORIES["Elektronik & Gadget"][0]
  );
  const [location, setLocation] = useState("Jakarta Selatan");
  const [priceInput, setPriceInput] = useState("");
  const [condition, setCondition] = useState<"Baru" | "Bekas">("Bekas");
  const [description, setDescription] = useState("");
  const [aiInfo, setAiInfo] = useState("");

  // Field khusus kategori Properti
  const [transactionType, setTransactionType] = useState<"Dijual" | "Disewakan">("Dijual");
  const [propertyType, setPropertyType] = useState("Rumah");
  const [landArea, setLandArea] = useState("");
  const [buildingArea, setBuildingArea] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");
  const [certificate, setCertificate] = useState("SHM");
  const [rentPeriod, setRentPeriod] = useState<"Bulanan" | "Tahunan">("Bulanan");

  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const isProperty = category === "Properti";
  const showRooms = isProperty && propertyType !== "Tanah";
  const numericPrice = Number(priceInput.replace(/\D/g, "")) || 0;

  const handleCategoryChange = (value: string) => {
    setCategory(value);
    setSubCategory(SUB_CATEGORIES[value][0]);
  };

  const handlePhotoSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;

    setFeedback(null);

    if (photos.length + files.length > MAX_PHOTOS) {
      setFeedback({
        type: "error",
        text: `Maksimal ${MAX_PHOTOS} foto per iklan.`,
      });
      return;
    }

    const oversized = files.find((f) => f.size > MAX_PHOTO_SIZE);
    if (oversized) {
      setFeedback({
        type: "error",
        text: `File "${oversized.name}" melebihi batas 5 MB.`,
      });
      return;
    }

    const nextPhotos: UploadedPhoto[] = files.map((file) => ({
      id: `${file.name}-${Date.now()}-${Math.random()}`,
      file,
      previewUrl: URL.createObjectURL(file),
    }));

    setPhotos((prev) => [...prev, ...nextPhotos]);
    e.target.value = "";
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!subCategory) {
      setFeedback({
        type: "error",
        text: "Pilih sub-kategori iklan.",
      });
      return;
    }

    if (photos.length === 0) {
      setFeedback({
        type: "error",
        text: "Unggah minimal 1 foto iklan.",
      });
      return;
    }

    if (!title.trim() || numericPrice <= 0) {
      setFeedback({
        type: "error",
        text: "Judul iklan dan harga wajib diisi.",
      });
      return;
    }

    // TODO: Upload foto ke Supabase Storage & insert ke tabel listings
    // (dan property_details jika isProperty === true)
    setFeedback({
      type: "success",
      text: "Iklan siap dipublikasikan! (Data berhasil divalidasi.)",
    });
  };

  const handleSaveDraft = () => {
    setFeedback({
      type: "success",
      text: "Draf iklan berhasil disimpan.",
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-4 text-xs text-slate-500">
          <Link href="/" className="hover:text-blue-700">
            Beranda
          </Link>
          <span className="mx-1">/</span>
          <Link href="/seller/listings" className="hover:text-blue-700">
            Iklan Saya
          </Link>
          <span className="mx-1">/</span>
          <span className="font-medium text-slate-700">Pasang Iklan</span>
        </nav>

        <header className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            Pasang Iklan Baru
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Lengkapi detail barang atau properti Anda agar mudah ditemukan pembeli
          </p>
        </header>

        {feedback && (
          <div
            className={`mb-6 flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium ${
              feedback.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            <span>{feedback.text}</span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]"
        >
          {/* Kolom Kiri: Form Utama */}
          <div className="space-y-6">
            {/* Card 1: Foto Iklan */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-gray-900">Foto Iklan</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Maks. {MAX_PHOTOS} foto, 5 MB per foto
              </p>

              <div className="mt-4 flex flex-wrap gap-3">
                {photos.map((photo, index) => (
                  <div
                    key={photo.id}
                    className="relative h-28 w-28 overflow-hidden rounded-xl border border-slate-200 bg-slate-100"
                  >
                    <img
                      src={photo.previewUrl}
                      alt={`Foto ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {index === 0 && (
                      <span className="absolute left-1.5 top-1.5 rounded-full bg-blue-700 px-2 py-0.5 text-[10px] font-semibold text-white">
                        Foto Utama
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleRemovePhoto(photo.id)}
                      aria-label="Hapus foto"
                      className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white text-slate-600 shadow hover:text-rose-600"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}

                {photos.length < MAX_PHOTOS && (
                  <>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      multiple
                      onChange={handlePhotoSelect}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex h-28 w-36 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 text-center transition-colors hover:border-blue-500 hover:bg-blue-50/40"
                    >
                      <Camera className="h-5 w-5 text-blue-600" />
                      <span className="text-xs font-semibold text-blue-700">
                        Unggah Foto ({photos.length}/{MAX_PHOTOS})
                      </span>
                      <span className="text-[10px] text-slate-400">
                        JPG, PNG, WebP
                      </span>
                    </button>
                  </>
                )}
              </div>
            </section>

            {/* Card 2: Informasi Dasar */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-base font-bold text-gray-900">
                Informasi Dasar
              </h2>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="title"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Judul Iklan
                  </label>
                  <input
                    id="title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: iPhone 15 Pro 256GB Natural Titanium Resmi iBox"
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="category"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Kategori
                    </label>
                    <select
                      id="category"
                      value={category}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600"
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="subCategory"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Sub-kategori
                    </label>
                    <select
                      key={category}
                      id="subCategory"
                      value={subCategory}
                      onChange={(e) => setSubCategory(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600"
                    >
                      {(SUB_CATEGORIES[category] ?? []).map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="location"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Lokasi
                    </label>
                    <select
                      id="location"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600"
                    >
                      {LOCATIONS.map((loc) => (
                        <option key={loc} value={loc}>
                          {loc}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="price"
                      className="mb-1.5 block text-xs font-semibold text-slate-700"
                    >
                      Harga
                    </label>
                    <div className="flex items-center rounded-xl border border-slate-300 bg-white px-3.5 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                      <span className="text-sm font-medium text-slate-400">
                        Rp
                      </span>
                      <input
                        id="price"
                        type="text"
                        inputMode="numeric"
                        required
                        value={
                          numericPrice
                            ? numericPrice.toLocaleString("id-ID")
                            : ""
                        }
                        onChange={(e) => setPriceInput(e.target.value)}
                        placeholder="0"
                        className="w-full py-2.5 pl-2 text-sm text-gray-900 outline-none"
                      />
                    </div>
                  </div>

                  {/* Toggle Kondisi disembunyikan jika kategori = Properti */}
                  {!isProperty ? (
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Kondisi
                      </span>
                      <div className="flex gap-2">
                        {(["Baru", "Bekas"] as const).map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setCondition(item)}
                            className={`rounded-full px-5 py-2 text-xs font-semibold transition-colors ${
                              condition === item
                                ? "bg-blue-700 text-white"
                                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <span className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Jenis Transaksi
                      </span>
                      <div className="flex gap-2">
                        {(["Dijual", "Disewakan"] as const).map((item) => (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setTransactionType(item)}
                            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                              transactionType === item
                                ? "bg-blue-700 text-white"
                                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Field Dinamis Khusus Properti */}
                {isProperty && (
                  <div className="space-y-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Tipe Properti
                        </label>
                        <select
                          value={propertyType}
                          onChange={(e) => setPropertyType(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        >
                          {PROPERTY_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Sertifikat
                        </label>
                        <select
                          value={certificate}
                          onChange={(e) => setCertificate(e.target.value)}
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        >
                          {CERTIFICATES.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      {transactionType === "Disewakan" && (
                        <div>
                          <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                            Periode Sewa
                          </label>
                          <select
                            value={rentPeriod}
                            onChange={(e) =>
                              setRentPeriod(
                                e.target.value as "Bulanan" | "Tahunan"
                              )
                            }
                            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                          >
                            <option value="Bulanan">Bulanan</option>
                            <option value="Tahunan">Tahunan</option>
                          </select>
                        </div>
                      )}
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Luas Tanah (m²)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={landArea}
                          onChange={(e) => setLandArea(e.target.value)}
                          placeholder="0"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        />
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                          Luas Bangunan (m²)
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={buildingArea}
                          onChange={(e) => setBuildingArea(e.target.value)}
                          placeholder="0"
                          className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                        />
                      </div>

                      {showRooms && (
                        <>
                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Kamar Tidur
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={bedrooms}
                              onChange={(e) => setBedrooms(e.target.value)}
                              placeholder="0"
                              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                            />
                          </div>

                          <div>
                            <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                              Kamar Mandi
                            </label>
                            <input
                              type="number"
                              min="0"
                              value={bathrooms}
                              onChange={(e) => setBathrooms(e.target.value)}
                              placeholder="0"
                              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-600"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="description"
                    className="mb-1.5 block text-xs font-semibold text-slate-700"
                  >
                    Deskripsi Iklan
                  </label>
                  <textarea
                    id="description"
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Jelaskan kondisi barang, kelengkapan, atau keunggulan properti..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>
            </section>

            {/* Card 3: Info Tambahan untuk Admin AI */}
            <section className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-emerald-800">
                <Bot className="h-4 w-4" />
                <h2 className="text-sm font-bold">
                  Info Tambahan untuk Admin AI
                </h2>
              </div>
              <p className="mt-1 text-xs text-slate-600">
                Tulis detail penting (misal: bisa COD, jam operasional, garansi)
                agar Admin AI menjawab akurat.
              </p>

              <textarea
                rows={3}
                value={aiInfo}
                onChange={(e) => setAiInfo(e.target.value)}
                placeholder="Contoh: Kondisi mulus 98%, battery health 89%, kelengkapan fullset original iBox. Bisa COD area Jakarta Selatan (Pondok Indah / Gandaria)."
                className="mt-3 w-full rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </section>
          </div>

          {/* Kolom Kanan: Sticky Pratinjau */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <ListingPreviewCard
              imageUrl={photos[0]?.previewUrl ?? null}
              title={title}
              price={numericPrice}
              location={location}
              isProperty={isProperty}
              condition={condition}
              transactionType={transactionType}
              propertyType={propertyType}
              rentPeriod={rentPeriod}
              landArea={landArea}
              buildingArea={buildingArea}
              bedrooms={bedrooms}
              bathrooms={bathrooms}
              sellerName="Budi Santoso"
              sellerType="Perorangan"
              onSaveDraft={handleSaveDraft}
            />
          </div>
        </form>
      </main>
    </div>
  );
}