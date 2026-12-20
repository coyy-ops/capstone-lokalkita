import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { MapPin, MessageCircle } from "lucide-react";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../alamat.js";
import KartuProduk from "../components/KartuProduk.jsx";

export default function HalamanProfilUmkm() {
  const { id } = useParams();
  const [umkm, setUmkm] = useState(null);
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [status, setStatus] = useState("memuat");

  useEffect(() => {
    async function ambilProfil() {
      setStatus("memuat");
      try {
        const responUmkm = await fetch(`${ALAMAT_UMKM}/${id}`);
        if (responUmkm.status === 404) {
          setStatus("tidak-ada");
          return;
        }
        if (!responUmkm.ok) {
          throw new Error("Gagal mengambil profil UMKM");
        }
        const dataUmkm = await responUmkm.json();
        setUmkm(dataUmkm);

        const responProduk = await fetch(`${ALAMAT_PRODUK}?umkmId=${id}`);
        if (responProduk.ok) {
          setDaftarProduk(await responProduk.json());
        }
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }
    ambilProfil();
  }, [id]);

  function formatNomorWa(nomor) {
    if (!nomor) return "";
    const bersih = nomor.replace(/\D/g, "");
    if (bersih.startsWith("62")) {
      return `+62 ${bersih.slice(2, 5)}-${bersih.slice(5, 9)}-${bersih.slice(9)}`;
    }
    return nomor;
  }

  let isi;
  if (status === "memuat") {
    isi = (
      <div className="h-56 animate-pulse rounded-3xl border border-[#e2e8f0] bg-slate-100" />
    );
  } else if (status === "tidak-ada") {
    isi = (
      <div className="rounded-3xl border border-[#e2e8f0] bg-white p-10 text-center">
        <h1 className="font-display text-2xl font-bold text-[#1d2430]">
          UMKM tidak ditemukan
        </h1>
        <Link
          to="/katalog"
          className="mt-5 inline-flex rounded-xl bg-[#244b34] px-5 py-2.5 text-sm font-semibold text-white"
        >
          Kembali ke Katalog
        </Link>
      </div>
    );
  } else if (status === "gagal") {
    isi = (
      <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center text-sm text-red-700">
        Gagal memuat profil UMKM. Pastikan server lokal sedang berjalan.
      </div>
    );
  } else {
    const waLink = `https://wa.me/${umkm.whatsapp}?text=${encodeURIComponent(
      `Halo ${umkm.nama}, saya menemukan usaha Anda di Lokal Kita!`
    )}`;

    isi = (
      <>
        <section className="rounded-3xl border border-[#e2e8f0] bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#115e38] font-display text-xl font-bold text-white">
                {umkm.inisial}
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
                  {umkm.nama}
                </h1>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#64748b] sm:text-sm">
                  <MapPin className="h-3.5 w-3.5 text-[#17b857]" aria-hidden="true" />
                  <span>
                    Kec. {umkm.kecamatan}, Kota Padang · {umkm.alamat}
                  </span>
                </p>
              </div>
            </div>

            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-between gap-4 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 transition-colors hover:border-[#17b857] hover:bg-emerald-50/40"
            >
              <div>
                <p className="text-[10px] font-semibold tracking-wider text-[#64748b] uppercase">
                  Chat WhatsApp
                </p>
                <p className="text-sm font-bold text-[#1d2430]">
                  {formatNomorWa(umkm.whatsapp)}
                </p>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#17b857] text-white">
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>

          <div className="mt-6 border-t border-[#e2e8f0] pt-5">
            <h2 className="text-xs font-bold tracking-wide text-[#1d2430]">
              Cerita Usaha
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#64748b]">
              {umkm.cerita || "Belum ada cerita usaha yang ditambahkan."}
            </p>
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display mb-4 text-xl font-bold text-[#1d2430]">
            Katalog {umkm.nama}
          </h2>
          {daftarProduk.length === 0 ? (
            <div className="rounded-2xl border border-[#e2e8f0] bg-white p-8 text-center text-sm text-[#64748b]">
              UMKM ini belum memiliki produk terdaftar.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {daftarProduk.map((produk) => (
                <KartuProduk key={produk.id} produk={produk} umkm={umkm} />
              ))}
            </div>
          )}
        </section>
      </>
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
          {umkm?.nama || "Profil UMKM"}
        </span>
      </nav>
      {isi}
    </div>
  );
}
