import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Minus, Plus, Check } from "lucide-react";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../alamat.js";
import { useKeranjang } from "../KeranjangContext.jsx";
import { formatRupiah } from "../constants.js";
import BadgeStatus from "../components/BadgeStatus.jsx";

export default function HalamanDetailProduk() {
  const { id } = useParams();
  const { tambahKeKeranjang } = useKeranjang();

  const [produk, setProduk] = useState(null);
  const [umkm, setUmkm] = useState(null);
  const [status, setStatus] = useState("memuat");
  const [jumlah, setJumlah] = useState(1);
  const [baruDitambah, setBaruDitambah] = useState(false);

  // [id], bukan [], supaya saat URL berubah ke produk lain data diambil ulang
  useEffect(() => {
    async function ambilDetail() {
      setStatus("memuat");
      try {
        const respon = await fetch(`${ALAMAT_PRODUK}/${id}`);
        // 404 dibedakan dari gagal server agar pengguna tahu produk memang tidak ada
        if (respon.status === 404) {
          setStatus("tidak-ada");
          return;
        }
        if (!respon.ok) {
          throw new Error("Gagal mengambil detail produk");
        }
        const dataProduk = await respon.json();
        setProduk(dataProduk);

        const responUmkm = await fetch(`${ALAMAT_UMKM}/${dataProduk.umkmId}`);
        if (responUmkm.ok) {
          setUmkm(await responUmkm.json());
        }
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }
    ambilDetail();
  }, [id]);

  function handleTambah() {
    if (!produk || produk.status === "Out of Stock") return;
    // Kirim produk.id dari server (angka), bukan id string dari useParams
    tambahKeKeranjang(produk.id, jumlah);
    setBaruDitambah(true);
    setTimeout(() => setBaruDitambah(false), 1800);
  }

  let isi;
  if (status === "memuat") {
    isi = (
      <div className="h-[460px] animate-pulse rounded-3xl border border-[#e2e8f0] bg-slate-100" />
    );
  } else if (status === "tidak-ada") {
    isi = (
      <div className="rounded-3xl border border-[#e2e8f0] bg-white p-10 text-center">
        <h1 className="font-display text-2xl font-bold text-[#1d2430]">
          Produk tidak ditemukan
        </h1>
        <p className="mt-2 text-sm text-[#64748b]">
          Produk dengan ID tersebut tidak tersedia di katalog kami.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex rounded-xl bg-[#244b34] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115e38]"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  } else if (status === "gagal") {
    isi = (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700">
        Gagal memuat detail produk. Pastikan server lokal sedang berjalan.
      </div>
    );
  } else {
    const stokHabis = produk.status === "Out of Stock";
    isi = (
      <section className="grid grid-cols-1 gap-6 rounded-3xl border border-[#e2e8f0] bg-white p-5 sm:p-8 lg:grid-cols-2 lg:gap-10">
        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#f1f5f9] lg:aspect-auto lg:min-h-[420px]">
          {produk.foto ? (
            <img
              src={produk.foto}
              alt={produk.nama}
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-sm font-medium text-[#94a3b8]">
              Foto Produk
            </span>
          )}
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-semibold text-[#475569]">
                {produk.kategori}
              </span>
              {umkm && (
                <span className="rounded-full bg-[#f1f5f9] px-3 py-1 text-xs font-medium text-[#64748b]">
                  Kec. {umkm.kecamatan}, Padang
                </span>
              )}
            </div>

            <h1 className="font-display mt-4 text-2xl font-bold text-[#1d2430] sm:text-3xl">
              {produk.nama}
            </h1>
            <p className="font-display mt-2 text-2xl font-bold text-[#115e38]">
              {formatRupiah(produk.harga)}
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3">
              <BadgeStatus status={produk.status} />
              <span className="text-xs text-[#64748b]">
                Diperbarui: {produk.diperbarui || "Hari ini"}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#475569]">
              {produk.deskripsi ||
                "Belum ada deskripsi tambahan untuk produk ini."}
            </p>

            {umkm && (
              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-white p-4">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#115e38] font-display text-xs font-bold text-white">
                    {umkm.inisial}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#1d2430]">
                      {umkm.nama}
                    </p>
                    <p className="truncate text-xs text-[#64748b]">
                      Kec. {umkm.kecamatan}, Kota Padang
                    </p>
                  </div>
                </div>
                <Link
                  to={`/umkm/${umkm.id}`}
                  className="shrink-0 rounded-xl border border-[#cbd5e1] px-3.5 py-2 text-xs font-semibold text-[#1d2430] hover:bg-slate-50"
                >
                  Profil UMKM
                </Link>
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-col gap-3 border-t border-[#e2e8f0] pt-5 sm:flex-row sm:items-center">
            <div className="inline-flex h-12 w-fit items-center overflow-hidden rounded-xl border border-[#cbd5e1] bg-white">
              <button
                type="button"
                disabled={stokHabis || jumlah <= 1}
                onClick={() => setJumlah((j) => Math.max(1, j - 1))}
                aria-label="Kurangi jumlah"
                className="flex h-full w-11 items-center justify-center text-[#1d2430] hover:bg-slate-50 disabled:opacity-40"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-bold text-[#1d2430]">
                {jumlah}
              </span>
              <button
                type="button"
                disabled={stokHabis}
                onClick={() => setJumlah((j) => j + 1)}
                aria-label="Tambah jumlah"
                className="flex h-full w-11 items-center justify-center text-[#1d2430] hover:bg-slate-50 disabled:opacity-40"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={stokHabis}
              onClick={handleTambah}
              className={`inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl px-6 text-sm font-semibold text-white transition-colors ${
                stokHabis
                  ? "cursor-not-allowed bg-slate-300 text-slate-600"
                  : baruDitambah
                  ? "bg-[#17b857]"
                  : "bg-[#244b34] hover:bg-[#115e38]"
              }`}
            >
              {stokHabis ? (
                "Stok Sedang Habis"
              ) : baruDitambah ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Ditambahkan ke Keranjang</span>
                </>
              ) : (
                "Tambah ke Keranjang"
              )}
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#64748b]"
      >
        <Link to="/" className="hover:text-[#115e38]">
          Beranda
        </Link>
        <span>/</span>
        <Link to="/katalog" className="hover:text-[#115e38]">
          Katalog
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#1d2430]">
          {produk?.nama || "Detail Produk"}
        </span>
      </nav>

      {isi}
    </div>
  );
}
