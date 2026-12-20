import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../alamat.js";
import { DAFTAR_KATEGORI, DAFTAR_KECAMATAN } from "../constants.js";
import KartuProduk from "../components/KartuProduk.jsx";

export default function HalamanKatalog() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [status, setStatus] = useState("memuat");

  const [kataKunci, setKataKunci] = useState(searchParams.get("q") || "");
  const [kecamatan, setKecamatan] = useState(
    searchParams.get("kecamatan") || "Semua"
  );
  const [kategori, setKategori] = useState(
    searchParams.get("kategori") || "Semua"
  );

  useEffect(() => {
    async function ambilData() {
      try {
        const [responProduk, responUmkm] = await Promise.all([
          fetch(ALAMAT_PRODUK),
          fetch(ALAMAT_UMKM),
        ]);
        if (!responProduk.ok || !responUmkm.ok) {
          throw new Error("Gagal mengambil data katalog");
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

  function cariUmkm(umkmId) {
    return daftarUmkm.find((u) => Number(u.id) === Number(umkmId));
  }

  function resetFilter() {
    setKataKunci("");
    setKecamatan("Semua");
    setKategori("Semua");
    setSearchParams({});
  }

  // toLowerCase di kedua sisi supaya pencarian tidak sensitif huruf besar/kecil
  const kueri = kataKunci.trim().toLowerCase();
  const produkTampil = daftarProduk.filter((produk) => {
    const umkm = cariUmkm(produk.umkmId);
    const cocokKategori =
      kategori === "Semua" || produk.kategori === kategori;
    const cocokKecamatan =
      kecamatan === "Semua" || umkm?.kecamatan === kecamatan;
    const cocokKata =
      !kueri ||
      produk.nama.toLowerCase().includes(kueri) ||
      (umkm?.nama || "").toLowerCase().includes(kueri);
    return cocokKategori && cocokKecamatan && cocokKata;
  });

  let isi;
  if (status === "memuat") {
    isi = (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((n) => (
          <div
            key={n}
            className="h-72 animate-pulse rounded-2xl border border-[#e2e8f0] bg-slate-100"
          />
        ))}
      </div>
    );
  } else if (status === "gagal") {
    isi = (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
        Gagal memuat katalog produk. Pastikan server lokal sedang berjalan.
      </div>
    );
  } else if (produkTampil.length === 0) {
    isi = (
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-10 text-center">
        <p className="font-display text-base font-bold text-[#1d2430]">
          Produk tidak ditemukan
        </p>
        <p className="mt-1 text-sm text-[#64748b]">
          Coba ubah kata kunci pencarian atau filter kecamatan/kategori.
        </p>
        <button
          type="button"
          onClick={resetFilter}
          className="mt-4 rounded-xl bg-[#244b34] px-4 py-2 text-xs font-semibold text-white hover:bg-[#115e38]"
        >
          Reset Filter
        </button>
      </div>
    );
  } else {
    isi = (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {produkTampil.map((produk) => (
          <KartuProduk
            key={produk.id}
            produk={produk}
            umkm={cariUmkm(produk.umkmId)}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
          Katalog Produk UMKM
        </h1>
        {status === "berhasil" && (
          <p className="text-sm text-[#64748b]">
            Menampilkan {produkTampil.length} dari {daftarProduk.length} produk
          </p>
        )}
      </div>

      {/* Filter Bar */}
      <section
        aria-label="Filter katalog"
        className="mb-6 flex flex-col gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-3 sm:p-4 lg:flex-row lg:items-center"
      >
        <input
          type="text"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Cari produk atau nama UMKM..."
          aria-label="Cari produk atau nama UMKM"
          className="h-11 flex-1 rounded-xl border border-[#cbd5e1] bg-white px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
        />

        <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
          <select
            value={kecamatan}
            onChange={(e) => setKecamatan(e.target.value)}
            aria-label="Filter kecamatan"
            className="h-11 rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
          >
            <option value="Semua">Semua Kecamatan</option>
            {DAFTAR_KECAMATAN.map((kec) => (
              <option key={kec} value={kec}>
                {kec}
              </option>
            ))}
          </select>

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            aria-label="Filter kategori"
            className="h-11 rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
          >
            <option value="Semua">Semua Kategori</option>
            {DAFTAR_KATEGORI.map((kat) => (
              <option key={kat} value={kat}>
                {kat}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={resetFilter}
            className="col-span-2 h-11 rounded-xl border border-[#cbd5e1] bg-white px-5 text-sm font-semibold text-[#1d2430] transition-colors hover:bg-slate-50 sm:col-span-1"
          >
            Reset
          </button>
        </div>
      </section>

      {isi}
    </div>
  );
}
