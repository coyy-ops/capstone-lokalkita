import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_MASUK } from "../../alamat.js";
import { useAuth } from "../../AuthContext.jsx";
import LogoLokalKita from "../../components/LogoLokalKita.jsx";

export default function HalamanMasukAdmin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pesanError, setPesanError] = useState("");
  const [sedangMengirim, setSedangMengirim] = useState(false);

  const { masuk } = useAuth();
  const navigate = useNavigate();

  async function kirim(e) {
    e.preventDefault();
    setPesanError("");
    setSedangMengirim(true);

    try {
      const respon = await fetch(ALAMAT_MASUK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (respon.status === 400) {
        setPesanError("Email atau kata sandi admin salah.");
        return;
      }

      if (!respon.ok) {
        throw new Error("Gagal masuk");
      }

      const data = await respon.json();
      masuk(data.accessToken, {
        id: data.user?.id,
        email: data.user?.email || email,
        nama: data.user?.nama || "Admin LokalKita",
        role: "admin",
      });
      navigate("/admin/umkm");
    } catch {
      setPesanError(
        "Tidak dapat terhubung ke server. Pastikan npm run server sedang berjalan."
      );
    } finally {
      setSedangMengirim(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f8fafc] px-4 py-10">
      <main className="w-full max-w-[460px] rounded-3xl border border-[#e2e8f0] bg-white p-7 shadow-sm sm:p-10">
        <div className="flex flex-col items-center text-center">
          <LogoLokalKita />
          <span className="mt-3 rounded-full bg-[#e6f7ed] px-3 py-1 text-[11px] font-semibold text-[#115e38]">
            Super Admin
          </span>
          <h1 className="font-display mt-3 text-2xl font-bold text-[#1d2430]">
            Masuk Dashboard
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            Kelola mitra UMKM dan katalog produk Kota Padang
          </p>
        </div>

        <form onSubmit={kirim} className="mt-6 space-y-4">
          {pesanError && (
            <div
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {pesanError}
            </div>
          )}

          <div>
            <label
              htmlFor="admin-email"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Email Admin
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@lokalkita.id"
              className="h-12 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Kata Sandi
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className="h-12 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
            />
          </div>

          <button
            type="submit"
            disabled={sedangMengirim}
            className="flex h-12 w-full items-center justify-center rounded-xl bg-[#244b34] text-sm font-semibold text-white transition-colors hover:bg-[#115e38] disabled:opacity-60"
          >
            {sedangMengirim ? "Memproses..." : "Masuk ke Dashboard"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#e2e8f0] pt-4 text-center text-xs text-[#64748b]">
          <Link to="/" className="font-semibold text-[#115e38] hover:underline">
            ← Kembali ke Halaman Konsumen
          </Link>
        </div>
      </main>
    </div>
  );
}
