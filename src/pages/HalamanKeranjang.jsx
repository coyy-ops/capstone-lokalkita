import { useEffect, useState } from "react";
import { Link } from "react-router";
import { MessageCircle, Minus, Plus, ShoppingBag } from "lucide-react";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../alamat.js";
import { useKeranjang } from "../KeranjangContext.jsx";
import { formatRupiah } from "../constants.js";
import BadgeStatus from "../components/BadgeStatus.jsx";

export default function HalamanKeranjang() {
  const { itemKeranjang, ubahJumlah, hapusDariKeranjang } = useKeranjang();
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [status, setStatus] = useState("memuat");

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

  // Gabungkan id & jumlah dari Context dengan data harga/nama terbaru dari server
  const itemLengkap = itemKeranjang
    .map((entry) => {
      const produk = daftarProduk.find(
        (p) => Number(p.id) === Number(entry.id)
      );
      if (!produk) return null;
      const umkm = daftarUmkm.find(
        (u) => Number(u.id) === Number(produk.umkmId)
      );
      return { ...entry, produk, umkm };
    })
    .filter(Boolean);

  // Kelompokkan item per UMKM karena pemesanan WhatsApp dikirim langsung ke tiap penjual
  const grupPerUmkm = [];
  for (const item of itemLengkap) {
    const key = item.umkm?.id || 0;
    let grup = grupPerUmkm.find((g) => g.key === key);
    if (!grup) {
      grup = {
        key,
        umkm: item.umkm,
        items: [],
      };
      grupPerUmkm.push(grup);
    }
    grup.items.push(item);
  }

  function buatLinkWa(grup) {
    const nomor = grup.umkm?.whatsapp || "6281267001122";
    const subtotal = grup.items.reduce(
      (total, it) => total + it.produk.harga * it.jumlah,
      0
    );
    const baris = grup.items.map(
      (it) =>
        `- ${it.produk.nama} (${it.jumlah}x) = ${formatRupiah(
          it.produk.harga * it.jumlah
        )}`
    );
    const pesan = `Halo ${
      grup.umkm?.nama || "UMKM"
    }, saya ingin memesan melalui Lokal Kita:\n${baris.join(
      "\n"
    )}\n\nTotal: ${formatRupiah(subtotal)}`;
    return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
  }

  let isi;
  if (status === "memuat") {
    isi = (
      <div className="h-64 animate-pulse rounded-3xl border border-[#e2e8f0] bg-slate-100" />
    );
  } else if (status === "gagal") {
    isi = (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700">
        Gagal memuat data keranjang. Pastikan server lokal sedang berjalan.
      </div>
    );
  } else if (grupPerUmkm.length === 0) {
    isi = (
      <div className="flex flex-col items-center rounded-3xl border border-[#e2e8f0] bg-white px-6 py-14 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f5f9] text-[#64748b]">
          <ShoppingBag className="h-6 w-6" aria-hidden="true" />
        </span>
        <h2 className="font-display mt-4 text-lg font-bold text-[#1d2430]">
          Keranjang masih kosong
        </h2>
        <p className="mt-1 max-w-sm text-sm text-[#64748b]">
          Jelajahi produk UMKM Kota Padang dan tambahkan produk pilihanmu ke
          keranjang.
        </p>
        <Link
          to="/katalog"
          className="mt-5 inline-flex rounded-xl bg-[#244b34] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#115e38]"
        >
          Mulai Belanja
        </Link>
      </div>
    );
  } else {
    isi = (
      <div className="space-y-5">
        {grupPerUmkm.map((grup) => {
          const subtotal = grup.items.reduce(
            (total, it) => total + it.produk.harga * it.jumlah,
            0
          );
          return (
            <section
              key={grup.key}
              className="overflow-hidden rounded-3xl border border-[#e2e8f0] bg-white"
            >
              <div className="flex items-center justify-between border-b border-[#e2e8f0] bg-[#f8fafc] px-5 py-4 sm:px-6">
                <div>
                  <h2 className="font-display text-base font-bold text-[#1d2430]">
                    {grup.umkm?.nama || "UMKM Lokal"}
                  </h2>
                  <p className="text-xs text-[#64748b]">
                    Kec. {grup.umkm?.kecamatan || "Padang"}, Padang
                  </p>
                </div>
                <span className="text-xs font-medium text-[#64748b]">
                  {grup.items.length} produk
                </span>
              </div>

              <div className="divide-y divide-[#e2e8f0]">
                {grup.items.map(({ id, jumlah, produk }) => (
                  <div
                    key={id}
                    className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/produk/${produk.id}`}
                        className="text-sm font-bold text-[#1d2430] hover:text-[#115e38]"
                      >
                        {produk.nama}
                      </Link>
                      <div className="mt-1 flex flex-wrap items-center gap-2">
                        <span className="text-xs text-[#64748b]">
                          {formatRupiah(produk.harga)}
                        </span>
                        <BadgeStatus status={produk.status} />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                      <div className="inline-flex h-9 items-center overflow-hidden rounded-lg border border-[#cbd5e1] bg-white">
                        <button
                          type="button"
                          onClick={() => ubahJumlah(id, jumlah - 1)}
                          aria-label={`Kurangi ${produk.nama}`}
                          className="flex h-full w-8 items-center justify-center text-[#1d2430] hover:bg-slate-50"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold text-[#1d2430]">
                          {jumlah}
                        </span>
                        <button
                          type="button"
                          onClick={() => ubahJumlah(id, jumlah + 1)}
                          aria-label={`Tambah ${produk.nama}`}
                          className="flex h-full w-8 items-center justify-center text-[#1d2430] hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <p className="font-display w-24 text-right text-sm font-bold text-[#1d2430]">
                        {formatRupiah(produk.harga * jumlah)}
                      </p>

                      <button
                        type="button"
                        onClick={() => hapusDariKeranjang(id)}
                        className="text-xs font-semibold text-red-600 hover:underline"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 border-t border-[#e2e8f0] bg-[#f8fafc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                  <p className="text-xs text-[#64748b]">
                    Subtotal {grup.umkm?.nama || "UMKM"}
                  </p>
                  <p className="font-display text-lg font-bold text-[#1d2430]">
                    {formatRupiah(subtotal)}
                  </p>
                </div>

                <a
                  href={buatLinkWa(grup)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#115e38] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#244b34]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Pesan via WhatsApp</span>
                </a>
              </div>
            </section>
          );
        })}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
            Keranjang Belanja
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            Pemesanan dikirim terpisah per UMKM langsung ke WhatsApp penjual.
          </p>
        </div>
        <Link
          to="/katalog"
          className="text-sm font-semibold text-[#115e38] hover:underline"
        >
          + Tambah produk
        </Link>
      </div>

      {isi}
    </div>
  );
}
