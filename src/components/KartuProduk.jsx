import { Link } from "react-router";
import { Plus } from "lucide-react";
import { useKeranjang } from "../KeranjangContext.jsx";
import { formatRupiah } from "../constants.js";
import BadgeStatus from "./BadgeStatus.jsx";

// Kartu memakai tag semantik <article> karena mewakili satu entitas produk mandiri
export default function KartuProduk({ produk, umkm }) {
  const { tambahKeKeranjang } = useKeranjang();
  const stokHabis = produk.status === "Out of Stock";

  const subjudul = umkm
    ? `${umkm.nama} · ${umkm.kecamatan}`
    : produk.kategori;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white shadow-[0_1px_2px_rgba(29,36,48,0.04)] transition-all hover:border-[#cbd5e1] hover:shadow-md">
      <Link
        to={`/produk/${produk.id}`}
        className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden bg-[#f1f5f9] p-4"
      >
        {produk.foto ? (
          <img
            src={produk.foto}
            alt={produk.nama}
            className="h-full w-full rounded-xl object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="text-xs font-medium text-[#94a3b8]">
            Foto Produk
          </span>
        )}
      </Link>

      {/* Flexbox vertikal dengan flex-1 agar harga dan tombol "+" selalu sejajar di bagian bawah */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <BadgeStatus status={produk.status} />
          <span className="text-[11px] font-medium text-[#94a3b8]">
            {produk.jamUpdate || "08:00"}
          </span>
        </div>

        <Link to={`/produk/${produk.id}`} className="mb-1 block">
          <h3 className="font-display text-[15px] font-bold leading-snug text-[#1d2430] transition-colors group-hover:text-[#115e38]">
            {produk.nama}
          </h3>
        </Link>

        <p className="mb-4 text-xs text-[#64748b]">{subjudul}</p>

        <div className="mt-auto flex items-center justify-between gap-2">
          <p
            className={`font-display text-base font-bold ${
              stokHabis ? "text-[#94a3b8]" : "text-[#1d2430]"
            }`}
          >
            {formatRupiah(produk.harga)}
          </p>

          <button
            type="button"
            disabled={stokHabis}
            onClick={() => tambahKeKeranjang(produk.id, 1)}
            aria-label={
              stokHabis
                ? `${produk.nama} sedang habis`
                : `Tambah ${produk.nama} ke keranjang`
            }
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
              stokHabis
                ? "cursor-not-allowed bg-[#f1f5f9] text-[#cbd5e1]"
                : "bg-[#244b34] text-white hover:bg-[#115e38] active:scale-95"
            }`}
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
