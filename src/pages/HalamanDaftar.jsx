import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { IdCard } from "lucide-react";
import { ALAMAT_DAFTAR } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";
import LogoLokalKita from "../components/LogoLokalKita.jsx";

export default function HalamanDaftar() {
  const [nama, setNama] = useState("");
  const [nik, setNik] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");
  const [namaFileKtp, setNamaFileKtp] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [pesanError, setPesanError] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);

  const { masuk } = useAuth();
  const navigate = useNavigate();

  async function kirim(e) {
    e.preventDefault();
    setPesanError("");

    if (password.length < 8) {
      setPesanError("Kata sandi minimal 8 karakter.");
      return;
    }
    if (password !== konfirmasi) {
      setPesanError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setSedangMengirim(true);
    try {
      const respon = await fetch(ALAMAT_DAFTAR, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          password,
          nama,
          nik,
          noHp,
          role: "customer",
        }),
      });

      const data = await respon.json().catch(() => ({}));
      if (respon.status === 400) {
        setPesanError(
          typeof data === "string"
            ? data
            : "Pendaftaran ditolak. Periksa kembali email dan kata sandi."
        );
        return;
      }
      if (!respon.ok) {
        throw new Error("Gagal mendaftar");
      }

      masuk(data.accessToken, {
        id: data.user?.id,
        email: data.user?.email || email,
        nama: data.user?.nama || nama,
        role: data.user?.role || "customer",
      });
      navigate("/");
    } catch {
      setPesanError(
        "Tidak dapat terhubung ke server. Pastikan server lokal sedang berjalan."
      );
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-10">
      <main className="w-full max-w-[512px] rounded-3xl border border-[#e2e8f0] bg-white p-6 shadow-[0_1px_2px_rgba(31,46,69,0.08)] sm:p-8">
        <div className="flex flex-col items-center text-center">
          <Link to="/" aria-label="Lokal Kita">
            <LogoLokalKita />
          </Link>
          <h1 className="font-display mt-3 text-xl font-bold text-[#1d2430]">
            Daftar Akun Konsumen
          </h1>
          <p className="mt-0.5 text-xs text-[#64748b]">
            Discover Nearby, Support Local
          </p>
        </div>

        <form onSubmit={kirim} className="mt-5 space-y-3.5">
          {pesanError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700"
            >
              {pesanError}
            </div>
          )}

          <div>
            <label
              htmlFor="nama"
              className="mb-1 block text-xs font-semibold text-[#1d2430]"
            >
              Nama Lengkap
            </label>
            <input
              id="nama"
              type="text"
              required
              value={nama}
              onChange={(e) => setNama(e.target.value)}
              placeholder="Contoh: Nadia Putri"
              className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="nik"
                className="mb-1 block text-xs font-semibold text-[#1d2430]"
              >
                NIK
              </label>
              <input
                id="nik"
                type="text"
                inputMode="numeric"
                maxLength={16}
                required
                value={nik}
                onChange={(e) => setNik(e.target.value.replace(/\D/g, ""))}
                placeholder="16 digit NIK"
                className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
              />
            </div>

            <div>
              <label
                htmlFor="noHp"
                className="mb-1 block text-xs font-semibold text-[#1d2430]"
              >
                No. HP
              </label>
              <input
                id="noHp"
                type="tel"
                required
                value={noHp}
                onChange={(e) => setNoHp(e.target.value)}
                placeholder="0812xxxxxxxx"
                className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1 block text-xs font-semibold text-[#1d2430]"
            >
              Email (Gmail)
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@gmail.com"
              className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
            />
          </div>

          <div>
            <span className="mb-1 block text-xs font-semibold text-[#1d2430]">
              Foto / Scan KTP
            </span>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-[#cbd5e1] bg-[#f8fafc] px-4 py-3 transition-colors hover:border-[#115e38]">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#e2e8f0] bg-white text-[#475569]">
                <IdCard className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-[#1d2430]">
                  {namaFileKtp || "Unggah foto atau scan KTP"}
                </span>
                <span className="block text-[11px] text-[#64748b]">
                  PNG / JPG · pastikan NIK terlihat jelas
                </span>
              </span>
              <span className="shrink-0 rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1d2430]">
                Pilih File
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                onChange={(e) =>
                  setNamaFileKtp(e.target.files?.[0]?.name || "")
                }
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="password"
                className="mb-1 block text-xs font-semibold text-[#1d2430]"
              >
                Kata Sandi
              </label>
              <input
                id="password"
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 8 karakter"
                className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
              />
            </div>

            <div>
              <label
                htmlFor="konfirmasi"
                className="mb-1 block text-xs font-semibold text-[#1d2430]"
              >
                Konfirmasi Kata Sandi
              </label>
              <input
                id="konfirmasi"
                type="password"
                required
                value={konfirmasi}
                onChange={(e) => setKonfirmasi(e.target.value)}
                placeholder="Ulangi kata sandi"
                className="h-10.5 w-full rounded-xl border border-[#cbd5e1] px-3.5 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={sedangMengirim}
            className="mt-1 flex h-11 w-full items-center justify-center rounded-xl bg-[#244b34] text-sm font-semibold text-white transition-colors hover:bg-[#115e38] disabled:opacity-60"
          >
            {sedangMengirim ? "Mendaftarkan..." : "Daftar Sekarang"}
          </button>
        </form>

        <div className="mt-5 border-t border-[#e2e8f0] pt-4 text-center text-xs text-[#64748b]">
          Sudah punya akun?{" "}
          <Link
            to="/masuk"
            className="font-semibold text-[#244b34] hover:underline"
          >
            Masuk
          </Link>
        </div>
      </main>
    </div>
  );
}
