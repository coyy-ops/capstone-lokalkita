import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { ALAMAT_MASUK } from "../alamat.js";
import { useAuth } from "../AuthContext.jsx";
import LogoLokalKita from "../components/LogoLokalKita.jsx";

export default function HalamanMasuk() {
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
      // POST, bukan GET, supaya kata sandi tidak muncul di URL maupun riwayat browser
      const respon = await fetch(ALAMAT_MASUK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      if (respon.status === 400) {
        // Pesan dibuat umum agar tidak membocorkan apakah email terdaftar atau tidak
        setPesanError("Email atau kata sandi salah.");
        return;
      }

      if (!respon.ok) {
        throw new Error("Gagal masuk");
      }

      const data = await respon.json();
      masuk(data.accessToken, {
        id: data.user?.id,
        email: data.user?.email || email,
        nama: data.user?.nama || email.split("@")[0],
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
      <main className="w-full max-w-[460px] rounded-3xl border border-[#e2e8f0] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Link to="/" aria-label="Lokal Kita">
            <LogoLokalKita />
          </Link>
          <h1 className="font-display mt-4 text-2xl font-bold text-[#1d2430]">
            Masuk Konsumen
          </h1>
          <p className="mt-1 text-sm text-[#64748b]">
            Katalog UMKM Kota Padang
          </p>
        </div>

        <form onSubmit={kirim} className="mt-7 space-y-4">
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
              htmlFor="email"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nadia@unand.ac.id"
              className="h-12 w-full rounded-xl border border-[#cbd5e1] px-4 text-sm text-[#1d2430] placeholder-[#697689] outline-none focus:border-[#115e38] focus:ring-2 focus:ring-[#115e38]/15"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-semibold text-[#1d2430]"
            >
              Kata Sandi
            </label>
            <input
              id="password"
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
            className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-[#244b34] text-sm font-semibold text-white transition-colors hover:bg-[#115e38] disabled:opacity-60"
          >
            {sedangMengirim ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <div className="mt-6 border-t border-[#e2e8f0] pt-4 text-center text-sm text-[#64748b]">
          Belum punya akun?{" "}
          <Link
            to="/daftar"
            className="font-semibold text-[#244b34] hover:underline"
          >
            Daftar
          </Link>
        </div>
      </main>
    </div>
  );
}
