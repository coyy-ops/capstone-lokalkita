import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { ImagePlus } from "lucide-react";
import { ALAMAT_UMKM } from "../../alamat.js";
import { useAuth } from "../../AuthContext.jsx";
import { DAFTAR_KECAMATAN, buatInisial } from "../../constants.js";

export default function HalamanFormUmkm() {
  const { id } = useParams();
  const modeEdit = Boolean(id);
  const { token, keluar } = useAuth();
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [kecamatan, setKecamatan] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [cerita, setCerita] = useState("");
  const [aktif, setAktif] = useState(true);
  const [namaFile, setNamaFile] = useState("");
  const [sedangMenyimpan, setSedangMenyimpan] = useState(false);

  useEffect(() => {
    if (!modeEdit) return;
    async function ambilUmkm() {
      try {
        const respon = await fetch(`${ALAMAT_UMKM}/${id}`);
        if (!respon.ok) throw new Error("UMKM tidak ditemukan");
        const data = await respon.json();
        setNama(data.nama || "");
        setKecamatan(data.kecamatan || "");
        setWhatsapp(data.whatsapp || "");
        setAlamat(data.alamat || "");
        setCerita(data.cerita || "");
        setAktif(Boolean(data.aktif));
      } catch {
        alert("Data UMKM tidak ditemukan.");
        navigate("/admin/umkm");
      }
    }
    ambilUmkm();
  }, [id, modeEdit, navigate]);

  async function simpan(e) {
    e.preventDefault();
    setSedangMenyimpan(true);

    // id tidak dikirim saat POST karena server yang memberi id baru otomatis
    const payload = {
      nama,
      inisial: buatInisial(nama),
      kecamatan,
      whatsapp,
      alamat,
      cerita,
      aktif,
      foto: "",
    };

    try {
      const url = modeEdit ? `${ALAMAT_UMKM}/${id}` : ALAMAT_UMKM;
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

      if (!respon.ok) throw new Error("Gagal menyimpan UMKM");
      navigate("/admin/umkm");
    } catch {
      alert("Gagal menyimpan data UMKM. Pastikan server lokal menyala.");
    } finally {
      setSedangMenyimpan(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <nav className="mb-2 flex items-center gap-2 text-xs text-[#64748b]">
          <Link to="/admin/umkm" className="hover:text-[#115e38]">
            Daftar UMKM
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#1d2430]">
            {modeEdit ? "Edit UMKM" : "Tambah UMKM"}
          </span>
        </nav>
        <h1 className="font-display text-2xl font-bold text-[#1d2430] sm:text-3xl">
          Form {modeEdit ? "Edit" : "Tambah"} UMKM
        </h1>
        <p className="mt-1 text-sm text-[#64748b]">
          Lengkapi data mitra UMKM dan kontak WhatsApp aktif.
        </p>
      </div>

      <form
        onSubmit={simpan}
        className="grid grid-cols-1 gap-6 lg:grid-cols-12"
      >
        <section className="space-y-5 rounded-2xl border border-[#e2e8f0] bg-white p-6 lg:col-span-8">
          <h2 className="font-display border-b border-[#e2e8f0] pb-3 text-base font-bold text-[#1d2430]">
            Informasi Usaha
          </h2>

          <div>
            <label
              htmlFor="nama-umkm"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Nama UMKM
            </label>
            <input
              id="nama-umkm"
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Dapur Uni Rani"
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="kecamatan-umkm"
                className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
              >
                Kecamatan Baku
              </label>
              <select
                id="kecamatan-umkm"
                required
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
                className="h-11 w-full rounded-xl border border-[#cbd5e1] bg-white px-3 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
              >
                <option value="">-- Pilih Kecamatan --</option>
                {DAFTAR_KECAMATAN.map((kec) => (
                  <option key={kec} value={kec}>
                    {kec}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="whatsapp-umkm"
                className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
              >
                Nomor WhatsApp
              </label>
              <input
                id="whatsapp-umkm"
                type="text"
                required
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value.replace(/\D/g, ""))}
                placeholder="6281267001122"
                className="h-11 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="alamat-umkm"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Alamat
            </label>
            <input
              id="alamat-umkm"
              type="text"
              required
              value={alamat}
              onChange={(e) => setAlamat(e.target.value)}
              placeholder="Jl. Dr. Moh. Hatta No. 14"
              className="h-11 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            />
          </div>

          <div>
            <label
              htmlFor="cerita-umkm"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Cerita Usaha
            </label>
            <textarea
              id="cerita-umkm"
              rows={4}
              value={cerita}
              onChange={(e) => setCerita(e.target.value)}
              placeholder="Cerita singkat usaha..."
              className="w-full rounded-xl border border-[#cbd5e1] p-4 text-sm text-[#1d2430] outline-none focus:border-[#115e38]"
            />
          </div>
        </section>

        <div className="space-y-4 lg:col-span-4">
          <section className="rounded-2xl border border-[#e2e8f0] bg-white p-6">
            <h2 className="font-display mb-4 text-base font-bold text-[#1d2430]">
              Logo / Foto UMKM
            </h2>
            <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#cbd5e1] bg-[#f8fafc] px-4 py-10 text-center transition-colors hover:border-[#115e38]">
              <ImagePlus className="h-9 w-9 text-[#94a3b8]" aria-hidden="true" />
              <span className="mt-2 text-sm font-semibold text-[#1d2430]">
                {namaFile || "Klik untuk pilih gambar"}
              </span>
              <span className="mt-1 text-xs text-[#64748b]">
                PNG atau JPG, maks. 2 MB
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(e) => setNamaFile(e.target.files?.[0]?.name || "")}
              />
            </label>
          </section>

          <div className="flex gap-3 rounded-2xl border border-[#e2e8f0] bg-white p-5">
            <Link
              to="/admin/umkm"
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl border border-[#cbd5e1] bg-white text-sm font-semibold text-[#1d2430] hover:bg-slate-50"
            >
              Batal
            </Link>
            <button
              type="submit"
              disabled={sedangMenyimpan}
              className="inline-flex h-11 flex-1 items-center justify-center rounded-xl bg-[#244b34] text-sm font-semibold text-white hover:bg-[#115e38] disabled:opacity-60"
            >
              {sedangMenyimpan ? "Menyimpan..." : "Simpan"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
