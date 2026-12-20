import { Link } from "react-router";

export default function HalamanTidakDitemukan() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
      <p className="font-display text-6xl font-bold text-[#115e38]">404</p>
      <h1 className="font-display mt-3 text-2xl font-bold text-[#1d2430]">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-2 text-sm text-[#64748b]">
        Maaf, alamat yang kamu buka tidak tersedia atau sudah dipindahkan.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex rounded-xl bg-[#244b34] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#115e38]"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}
