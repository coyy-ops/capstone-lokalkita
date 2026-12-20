import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../../alamat.js";
import { useAuth } from "../../AuthContext.jsx";
import BadgeStatus from "../../components/BadgeStatus.jsx";

export default function HalamanAdminUmkm() {
  const { token, keluar } = useAuth();
  const navigate = useNavigate();

  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [kataKunci, setKataKunci] = useState("");
  const [status, setStatus] = useState("memuat");

  useEffect(() => {
    async function ambilData() {
      try {
        const [responUmkm, responProduk] = await Promise.all([
          fetch(ALAMAT_UMKM),
          fetch(ALAMAT_PRODUK),
        ]);
        if (!responUmkm.ok || !responProduk.ok) {
          throw new Error("Gagal mengambil data");
        }
        const [dataUmkm, dataProduk] = await Promise.all([
          responUmkm.json(),
          responProduk.json(),
        ]);
        setDaftarUmkm(dataUmkm);
        setDaftarProduk(dataProduk);
        setStatus("berhasil");
      } catch {
        setStatus("gagal");
      }
    }
    ambilData();
  }, []);

  async function ubahStatusUmkm(umkm) {
    try {
      const respon = await fetch(`${ALAMAT_UMKM}/${umkm.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ aktif: !umkm.aktif }),
      });

      // 401 berarti token tidak valid atau kedaluwarsa, jadi hapus sesi dan minta login ulang
      if (respon.status === 401) {
        alert("Sesi admin telah berakhir. Silakan masuk kembali.");
        keluar();
        navigate("/admin/masuk");
        return;
      }

      if (!respon.ok) throw new Error("Gagal mengubah status UMKM");

      const diperbarui = await respon.json();
      setDaftarUmkm((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === diperbarui.id ? diperbarui : item
        )
      );
    } catch {
      alert("Gagal mengubah status UMKM. Pastikan server lokal menyala.");
    }
  }

  const totalAktif = daftarUmkm.filter((u) => u.aktif).length;
  const totalNonaktif = daftarUmkm.length - totalAktif;
  const persenAktif = daftarUmkm.length
    ? Math.round((totalAktif / daftarUmkm.length) * 100)
    : 0;

  const maksProduk = Math.max(
    1,
    ...daftarUmkm.map(
      (u) => daftarProduk.filter((p) => Number(p.umkmId) === Number(u.id)).length
    )
  );

  const kueri = kataKunci.trim().toLowerCase();
  const umkmTampil = daftarUmkm.filter(
    (u) =>
      !kueri ||
      u.nama.toLowerCase().includes(kueri) ||
      u.kecamatan.toLowerCase().includes(kueri)
  );

  const warnaBar = ["#244b34", "#115e38", "#94a3b8", "#17b857"];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
            Daftar UMKM
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            Kelola mitra UMKM dan status keaktifannya.
          </p>
        </div>
        <Link
          to="/admin/umkm/tambah"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-[#244b34] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#115e38]"
        >
          + Tambah UMKM
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">Total UMKM</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#1d2430]">
            {daftarUmkm.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">UMKM Aktif</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#115e38]">
            {totalAktif}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e2e8f0] bg-white p-5">
          <p className="text-xs font-medium text-[#64748b]">Nonaktif</p>
          <p className="font-display mt-1 text-3xl font-bold text-[#64748b]">
            {totalNonaktif}
          </p>
        </div>
      </div>

      {/* Charts Row matching Figma */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#1d2430]">
              Produk per UMKM
            </h2>
            <span className="text-xs text-[#64748b]">
              Berdasarkan daftar mitra
            </span>
          </div>

          <div className="flex h-48 items-end justify-around gap-4 border-b border-[#e2e8f0] px-2 pt-6">
            {daftarUmkm.map((u, idx) => {
              const jumlah = daftarProduk.filter(
                (p) => Number(p.umkmId) === Number(u.id)
              ).length;
              const tinggiPersen = Math.max(8, (jumlah / maksProduk) * 100);
              return (
                <div
                  key={u.id}
                  className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                >
                  <span className="text-xs font-semibold text-[#64748b]">
                    {jumlah}
                  </span>
                  <div
                    className="w-8 rounded-t-md transition-all sm:w-11"
                    style={{
                      height: `${tinggiPersen}%`,
                      backgroundColor: warnaBar[idx % warnaBar.length],
                    }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-2 flex justify-around gap-2 px-2">
            {daftarUmkm.map((u) => (
              <p
                key={u.id}
                className="flex-1 truncate text-center text-[11px] font-medium text-[#64748b]"
              >
                {u.nama}
              </p>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-[#e2e8f0] bg-white p-5 lg:col-span-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-sm font-bold text-[#1d2430]">
              Status Kemitraan
            </h2>
            <span className="text-xs text-[#64748b]">
              Total {daftarUmkm.length} UMKM
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-6 py-4 sm:flex-row">
            <div
              className="relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#115e38 0% ${persenAktif}%, #cbd5e1 ${persenAktif}% 100%)`,
              }}
              aria-label={`${persenAktif}% UMKM aktif`}
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-white font-display text-lg font-bold text-[#1d2430]">
                {persenAktif}%
              </div>
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#115e38]" />
                <span className="text-[#475569]">Aktif ({totalAktif})</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="h-3 w-3 rounded-full bg-[#cbd5e1]" />
                <span className="text-[#475569]">
                  Nonaktif ({totalNonaktif})
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-[#e2e8f0] bg-white p-4">
        <input
          type="text"
          value={kataKunci}
          onChange={(e) => setKataKunci(e.target.value)}
          placeholder="Cari nama UMKM atau kecamatan..."
          aria-label="Cari UMKM"
          className="h-11 w-full max-w-md rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38]"
        />
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-2xl border border-[#e2e8f0] bg-white">
        {status === "memuat" && (
          <p className="p-6 text-center text-sm text-[#64748b]">
            Memuat data UMKM...
          </p>
        )}
        {status === "gagal" && (
          <p className="p-6 text-center text-sm text-red-600">
            Gagal memuat data UMKM. Pastikan server lokal sedang berjalan.
          </p>
        )}
        {status === "berhasil" && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-xs font-semibold tracking-wider text-[#64748b] uppercase">
                <tr>
                  <th className="px-5 py-3.5">Nama UMKM</th>
                  <th className="px-5 py-3.5">Kecamatan</th>
                  <th className="px-5 py-3.5">WhatsApp</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e8f0]">
                {umkmTampil.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-8 text-center text-[#64748b]"
                    >
                      Tidak ada UMKM yang cocok.
                    </td>
                  </tr>
                ) : (
                  umkmTampil.map((umkm) => (
                    <tr key={umkm.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4 font-semibold text-[#1d2430]">
                        {umkm.nama}
                      </td>
                      <td className="px-5 py-4 text-[#475569]">
                        {umkm.kecamatan}
                      </td>
                      <td className="px-5 py-4 text-[#64748b]">
                        {umkm.whatsapp}
                      </td>
                      <td className="px-5 py-4">
                        <BadgeStatus
                          status={umkm.aktif ? "Aktif" : "Nonaktif"}
                        />
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            to={`/admin/umkm/edit/${umkm.id}`}
                            className="rounded-lg border border-[#cbd5e1] bg-white px-3 py-1.5 text-xs font-semibold text-[#1d2430] hover:bg-slate-50"
                          >
                            Edit
                          </Link>
                          <button
                            type="button"
                            onClick={() => ubahStatusUmkm(umkm)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                              umkm.aktif
                                ? "bg-[#fef2f2] text-[#b91c1c] hover:bg-[#fee2e2]"
                                : "border border-[#cbd5e1] bg-white text-[#1d2430] hover:bg-slate-50"
                            }`}
                          >
                            {umkm.aktif ? "Nonaktifkan" : "Aktifkan"}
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
