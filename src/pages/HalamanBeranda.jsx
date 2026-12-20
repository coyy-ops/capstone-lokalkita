import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  CakeSlice,
  Coffee,
  Gift,
  MapPin,
  Search,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../alamat.js";
import { DAFTAR_KATEGORI } from "../constants.js";
import KartuProduk from "../components/KartuProduk.jsx";

const IKON_KATEGORI = {
  Makanan: UtensilsCrossed,
  "Kue & Roti": CakeSlice,
  Minuman: Coffee,
  "Oleh-oleh": Gift,
  Kerajinan: ShoppingBag,
};

export default function HalamanBeranda() {
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [status, setStatus] = useState("memuat");
  const [kataKunci, setKataKunci] = useState("");
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const navigate = useNavigate();

  // [] di akhir useEffect agar data hanya diambil sekali saat halaman pertama kali tampil
  useEffect(() => {
    async function ambilData() {
      try {
        const [responProduk, responUmkm] = await Promise.all([
          fetch(ALAMAT_PRODUK),
          fetch(ALAMAT_UMKM),
        ]);
        if (!responProduk.ok || !responUmkm.ok) {
          throw new Error("Gagal mengambil data");
        }
        const [dataProduk, dataUmkm] = await Promise.all([
          responProduk.json(),
          responUmkm.json(),
        ]);
        setDaftarProduk(dataProduk);
        setDaftarUmkm(dataUmkm);
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }
    ambilData();
  }, []);

  function cariDariHero(e) {
    e.preventDefault();
    const kueri = kataKunci.trim();
    navigate(
      kueri
        ? `/katalog?q=${encodeURIComponent(kueri)}`
        : "/katalog"
    );
  }

  function cariUmkm(umkmId) {
    return daftarUmkm.find((u) => Number(u.id) === Number(umkmId));
  }

  const umkmUnggulan = daftarUmkm[0];

  // Hasil saringan dihitung langsung dari state, tidak disimpan sebagai state baru
  const produkPilihan = (
    kategoriAktif === "Semua"
      ? daftarProduk
      : daftarProduk.filter((p) => p.kategori === kategoriAktif)
  ).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      {/* Hero Section: Bento grid matching Figma */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-3xl bg-[#115e38] p-6 text-white sm:p-9 lg:col-span-8">
          <div>
            <span className="inline-flex rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-emerald-50">
              Discover Nearby, Support Local
            </span>
            <h1 className="font-display mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]">
              Karya Lokal Kota Padang,
              <br />
              Langsung dari{" "}
              <span className="italic text-[#f5d061]">Tangan Pertama.</span>
            </h1>
          </div>

          <form onSubmit={cariDariHero} className="mt-7">
            <label htmlFor="cari-hero" className="sr-only">
              Cari produk atau nama UMKM Padang
            </label>
            <div className="flex items-center rounded-full bg-white p-1.5 pl-5 shadow-sm">
              <input
                id="cari-hero"
                type="text"
                value={kataKunci}
                onChange={(e) => setKataKunci(e.target.value)}
                placeholder="Cari produk atau nama UMKM Padang..."
                className="min-w-0 flex-1 bg-transparent text-sm text-[#1d2430] placeholder-[#697689] outline-none"
              />
              <button
                type="submit"
                aria-label="Cari produk"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#17b857] text-white transition-colors hover:bg-[#115e38]"
              >
                <Search className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>

        {/* Kartu kanan Hero: Wilayah Populer & Profil UMKM */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-4 lg:grid-cols-1">
          <Link
            to="/katalog?kecamatan=Pauh"
            className="group flex items-center justify-between gap-4 rounded-3xl bg-[#1d2430] p-6 text-white transition-transform hover:-translate-y-0.5"
          >
            <div>
              <p className="text-xs font-medium text-[#17b857]">
                Wilayah Populer
              </p>
              <h2 className="font-display mt-1 text-xl font-bold">
                Kecamatan{" "}
                <span className="italic text-[#f5d061]">Pauh</span>
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Lihat produk UMKM sekitar Unand
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-[#17b857] transition-colors group-hover:bg-[#17b857] group-hover:text-white">
              <MapPin className="h-5 w-5" aria-hidden="true" />
            </div>
          </Link>

          <Link
            to={umkmUnggulan ? `/umkm/${umkmUnggulan.id}` : "/katalog"}
            className="group flex items-center justify-between gap-4 rounded-3xl border border-[#e2e8f0] bg-white p-6 transition-all hover:border-[#cbd5e1] hover:shadow-sm"
          >
            <div>
              <p className="text-xs font-medium text-[#64748b]">Profil UMKM</p>
              <h2 className="font-display mt-1 text-xl font-bold text-[#1d2430] group-hover:text-[#115e38]">
                {umkmUnggulan?.nama || "Dapur Uni Rani"}
              </h2>
              <p className="mt-1 text-xs text-[#64748b]">
                Lihat cerita &amp; katalog usaha
              </p>
            </div>
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#115e38] font-display text-sm font-bold text-white">
              {umkmUnggulan?.inisial || "UR"}
            </div>
          </Link>
        </div>
      </section>

      {/* Kategori */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl font-bold text-[#1d2430]">
            Kategori
          </h2>
          <button
            type="button"
            onClick={() => setKategoriAktif("Semua")}
            className="text-xs font-semibold text-[#115e38] hover:underline"
          >
            Lihat semua
          </button>
        </div>

        {/* Grid responsif mobile-first: 2 kolom di HP, 3 di tablet, 5 di desktop */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {DAFTAR_KATEGORI.map((kategori) => {
            const Ikon = IKON_KATEGORI[kategori] || ShoppingBag;
            const aktif = kategoriAktif === kategori;
            return (
              <button
                key={kategori}
                type="button"
                onClick={() =>
                  setKategoriAktif(aktif ? "Semua" : kategori)
                }
                className={`flex flex-col items-center justify-center gap-2.5 rounded-2xl border p-4 transition-all ${
                  aktif
                    ? "border-[#115e38] bg-white shadow-sm ring-1 ring-[#115e38]/20"
                    : "border-[#e2e8f0] bg-white hover:border-[#cbd5e1]"
                }`}
              >
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                    aktif
                      ? "bg-[#115e38] text-white"
                      : "bg-[#f1f5f9] text-[#475569]"
                  }`}
                >
                  <Ikon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold text-[#1d2430]">
                  {kategori}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Produk UMKM Pilihan */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-[#1d2430]">
            Produk UMKM Pilihan
          </h2>
          <Link
            to="/katalog"
            className="inline-flex items-center rounded-xl border border-[#cbd5e1] bg-white px-3.5 py-2 text-xs font-semibold text-[#1d2430] transition-colors hover:bg-slate-50"
          >
            Buka Katalog
          </Link>
        </div>

        {status === "memuat" && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-[#e2e8f0] bg-slate-100"
              />
            ))}
          </div>
        )}

        {status === "gagal" && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
            Gagal memuat produk dari server. Pastikan{" "}
            <code className="font-semibold">npm run server</code> sedang
            berjalan di port 3001.
          </div>
        )}

        {status === "berhasil" && produkPilihan.length === 0 && (
          <div className="rounded-2xl border border-[#e2e8f0] bg-white p-8 text-center text-sm text-[#64748b]">
            Belum ada produk untuk kategori <strong>{kategoriAktif}</strong>.
          </div>
        )}

        {status === "berhasil" && produkPilihan.length > 0 && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {produkPilihan.map((produk) => (
              <KartuProduk
                key={produk.id}
                produk={produk}
                umkm={cariUmkm(produk.umkmId)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
