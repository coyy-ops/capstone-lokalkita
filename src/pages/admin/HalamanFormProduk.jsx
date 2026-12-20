import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ALAMAT_PRODUK, ALAMAT_UMKM } from "../../alamat.js";
import { useAuth } from "../../AuthContext.jsx";
import { DAFTAR_KATEGORI, DAFTAR_STATUS_PRODUK } from "../../constants.js";

export default function HalamanFormProduk() {
  const { id } = useParams();
  const modeEdit = Boolean(id);
  const { token, keluar } = useAuth();
  const navigate = useNavigate();

  const [daftarUmkm, setDaftarUmkm] = useState([]);
  const [umkmId, setUmkmId] = useState("");
  const [kategori, setKategori] = useState("");
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");
  const [status, setStatus] = useState("Ready Stock");
  const [deskripsi, setDeskripsi] = useState("");
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  useEffect(() => {
    async function ambilAwal() {
      try {
        const responUmkm = await fetch(ALAMAT_UMKM);
        if (responUmkm.ok) {
          setDaftarUmkm(await responUmkm.json());
        }
        if (modeEdit) {
          const responProduk = await fetch(`${ALAMAT_PRODUK}/${id}`);
          if (!responProduk.ok) throw new Error("Produk tidak ditemukan");
          const data = await responProduk.json();
          setUmkmId(String(data.umkmId));
          setKategori(data.kategori || "");
          setNama(data.nama || "");
          setHarga(String(data.harga || ""));
          setStatus(data.status || "Ready Stock");
          setDeskripsi(data.deskripsi || "");
        }
      } catch {
        alert("Gagal memuat data produk.");
        navigate("/admin/produk");
      }
    }
    ambilAwal();
  }, [id, modeEdit, navigate]);

  async function simpan(e) {
    e.preventDefault();
    setSedangMenyimpan(true);

    const sekarang = new Date();
    const jamUpdate = sekarang.toLocaleTimeString("id-ID", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const diperbarui = `${sekarang.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })}, ${jamUpdate} WIB`;

    // Number(...) agar harga dan umkmId tersimpan sebagai angka di JSON server
    const payload = {
      umkmId: Number(umkmId),
      kategori,
      nama,
      harga: Number(harga),
      status,
      deskripsi,
      jamUpdate,
      diperbarui,
      foto: "",
    };

    try {
      const url = modeEdit ? `${ALAMAT_PRODUK}/${id}` : ALAMAT_PRODUK;
      const respon = await fetch(url, {
        method: modeEdit ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (respon.status === 401) {
        alert("Sesi admin telah berakhir. Silakan masuk kembali.");
        keluar();
        navigate("/admin/masuk");
        return;
      }

      if (!respon.ok) throw new Error("Gagal menyimpan produk");
      navigate("/admin/produk");
    } catch {
      alert("Gagal menyimpan produk. Pastikan server lokal menyala.");
    } finally {
      setSedangMenyimpan(false);
    }
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <nav className="flex items-center gap-2 text-xs text-[#64748b]">
        <Link to="/admin/produk" className="hover:text-[#115e38]">
          Daftar Produk
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#1d2430]">
          {modeEdit ? "Edit Produk" : "Tambah Produk"}
        </span>
      </nav>

      <form
        onSubmit={simpan}
        className="space-y-5 rounded-2xl border border-[#e2e8f0] bg-white p-6 sm:p-8"
      >
        <h1 className="font-display text-2xl font-bold text-[#1d2430]">
          Form {modeEdit ? "Edit" : "Tambah"} Produk
        </h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="pemilik-umkm"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Pemilik UMKM
            </label>
            <select
              id="pemilik-umkm"
              required
              value={umkmId}
              onChange={(e) => setUmkmId(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            >
              <option value="">-- Pilih UMKM --</option>
              {daftarUmkm.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nama}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="kategori-produk"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Kategori
            </label>
            <select
              id="kategori-produk"
              required
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            >
              <option value="">-- Pilih Kategori --</option>
              {DAFTAR_KATEGORI.map((kat) => (
                <option key={kat} value={kat}>
                  {kat}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="nama-produk"
            className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
          >
            Nama Produk
          </label>
          <input
            id="nama-produk"
            type="text"
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Brownies Cokelat Panggang"
            className="h-11 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="harga-produk"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Harga (Rp)
            </label>
            <input
              id="harga-produk"
              type="number"
              min="0"
              required
              value={harga}
              onChange={(e) => setHarga(e.target.value)}
              placeholder="45000"
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            />
          </div>

          <div>
            <label
              htmlFor="status-produk"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Status Ketersediaan
            </label>
            <select
              id="status-produk"
              required
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            >
              {DAFTAR_STATUS_PRODUK.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="deskripsi-produk"
            className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
          >
            Deskripsi
          </label>
          <textarea
            id="deskripsi-produk"
            rows={4}
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            placeholder="Deskripsi produk..."
            className="w-full rounded-xl border border-[#cbd5e1] p-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
          />
        </div>

        <div className="flex justify-end gap-3 border-t border-[#e2e8f0] pt-5">
          <Link
            to="/admin/produk"
            className="inline-flex h-11 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white px-5 text-sm font-semibold text-[#1d2430] hover:bg-slate-50"
          >
            Batal
          </Link>
          <button
            type="submit"
            disabled={sedangMenyimpan}
            className="inline-flex h-11 items-center justify-center rounded-xl bg-[#244b34] px-6 text-sm font-semibold text-white hover:bg-[#115e38] disabled:opacity-60"
          >
            {sedangMenyimpan ? "Menyimpan..." : "Simpan"}
          </button>
        </div>
      </form>
    </div>
  );
}
