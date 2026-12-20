import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../../alamat.js";
import { useAuth } from "../../AuthContext.jsx";
import {
  DAFTAR_KATEGORI,
  DAFTAR_STATUS_PRODUK,
  formatRupiah,
} from "../../constants.js";
import BadgeStatus from "../../components/BadgeStatus.jsx";

export default function HalamanAdminProduk() {
  const { token, keluar } = useAuth();
  const navigate = useNavigate();

  const [daftarProduk, setDaftarProduk] = useState([]);
  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [kataKunci, setKataKunci] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");
  const [statusMuat, setStatusMuat] = useState("memuat");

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
        setStatusMuat("berhasil");
      } catch {
        setStatusMuat("gagal");
      }
    }
    ambilData();
  }, []);

  function cariUmkm(umkmId) {
    return daftarUmkm.find((u) => Number(u.id) === Number(umkmId));
  }

  async function hapusProduk(produk) {
    // confirm dulu karena data yang dihapus dari server tidak bisa dikembalikan
    if (!window.confirm(`Hapus produk "${produk.nama}"?`)) return;

    try {
      const respon = await fetch(`${ALAMAT_PRODUK}/${produk.id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (respon.status === 401) {
        alert("Sesi admin telah berakhir. Silakan masuk kembali.");
        keluar();
        navigate("/admin/masuk");
        return;
      }

      if (!respon.ok) throw new Error("Gagal menghapus produk");

      setDaftarProduk((sebelumnya) =>
        sebelumnya.filter((p) => p.id !== produk.id)
      );
    } catch {
      alert("Gagal menghapus produk. Pastikan server lokal menyala.");
    }
  }

  const totalTersedia = daftarProduk.filter(
    (p) => p.status !== "Out of Stock"
  ).length;
  const totalHabis = daftarProduk.filter(
    (p) => p.status === "Out of Stock"
  ).length;

  const maksKategori = Math.max(
    1,
    ...DAFTAR_KATEGORI.map(
      (k) => daftarProduk.filter((p) => p.kategori === k).length
    )
  );

  const kueri = kataKunci.trim().toLowerCase();
  const produkTampil = daftarProduk.filter((p) => {
    const umkm = cariUmkm(p.umkmId);
    const cocokStatus =
      filterStatus === "Semua" || p.status === filterStatus;
    const cocokKata =
      !kueri ||
      p.nama.toLowerCase().includes(kueri) ||
      (umkm?.nama || "").toLowerCase().includes(kueri);
    return cocokStatus && cocokKata;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
            Daftar Produk
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            Kelola katalog produk dan status ketersediaan stok.
          </p>
        </div>
        <Link
          to="/admin/produk/tambah"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-[#244b34] px-5 text-sm font-semibold text-white hover:bg-[#115e38]"
        >
          + Tambah Produk
        </Link>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">Total Produk</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#1d2430]">
            {daftarProduk.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">Tersedia</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#115e38]">
            {totalTersedia}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">Out of Stock</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#64748b]">
            {totalHabis}
          </p>
        </div>
      </div>

      {/* Chart Produk per Kategori */}
      <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-sm font-bold text-[#1d2430]">
            Produk per Kategori
          </h2>
          <span className="text-xs text-[#64748b]">Sebaran katalog</span>
        </div>

        <div className="flex h-44 items-end justify-around gap-3 border-b border-[#e2e8f0] px-2 pt-6">
          {DAFTAR_KATEGORI.map((kategori) => {
            const jumlah = daftarProduk.filter(
              (p) => p.kategori === kategori
            ).length;
            const tinggi = Math.max(jumlah === 0 ? 2 : 12, (jumlah / maksKategori) * 100);
            return (
              <div
                key={kategori}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
              >
                <span className="text-xs font-semibold text-[#64748b]">
                  {jumlah}
                </span>
                <div
                  className="w-8 rounded-t-md bg-[#115e38] sm:w-11"
                  style={{ height: `${tinggi}%` }}
                />
              </div>
            );
          })}
        </div>
        <div className="mt-2 flex justify-around gap-2 px-2">
          {DAFTAR_KATEGORI.map((kategori) => (
            <p
              key={kategori}
              className="flex-1 truncate text-center text-[11px] font-medium text-[#64748b]"
            >
              {kategori}
            </p>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-4 sm:flex-row">
        <input
          type="text"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Cari produk atau UMKM..."
          aria-label="Cari produk"
          className="h-11 flex-1 rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38]"
        />
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          aria-label="Filter status produk"
          className="h-11 rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
        >
          <option value="Semua">Semua Status</option>
          {DAFTAR_STATUS_PRODUK.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white">
        {statusMuat === "memuat" && (
          <p className="p-6 text-center text-sm text-[#64748b]">
            Memuat data produk...
          </p>
        )}
        {statusMuat === "gagal" && (
          <p className="p-6 text-center text-sm text-red-600">
            Gagal memuat data produk. Pastikan server lokal sedang berjalan.
          </p>
        )}
        {statusMuat === "berhasil" && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-xs font-semibold tracking-wider text-[#64748b] uppercase">
                <tr>
                  <th className="px-5 py-3.5">Produk</th>
                  <th className="px-5 py-3.5">UMKM</th>
                  <th className="px-5 py-3.5">Kategori</th>
                  <th className="px-5 py-3.5">Harga</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {produkTampil.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-5 py-8 text-center text-[#64748b]"
                    >
                      Tidak ada produk yang cocok.
                    </td>
                  </tr>
                ) : (
                  produkTampil.map((produk) => (
                    <tr key={produk.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4 font-semibold text-[#1d2430]">
                        {produk.nama}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">
                        {cariUmkm(produk.umkmId)?.nama || "-"}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">
                        {produk.kategori}
                      </td>
                      <td className="px-5 py-4 font-semibold text-[#1d2430]">
                        {formatRupiah(produk.harga)}
                      </td>
                      <td className="px-5 py-4">
                        <BadgeStatus status={produk.status} />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/admin/produk/edit/${produk.id}`}
                            className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1d2430] hover:bg-slate-50"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => hapusProduk(produk)}
                            className="rounded-lg bg-[#fef2f2] px-3 py-1.5 text-xs font-semibold text-[#b91c1c] hover:bg-[#fee2e2]"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
