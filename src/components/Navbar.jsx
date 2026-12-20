import { Link, NavLink, useNavigate } from "react-router";
import { Home, LayoutGrid, ShoppingBag } from "lucide-react";
import { useAuth } from "../AuthContext.jsx";
import { useKeranjang } from "../KeranjangContext.jsx";
import LogoLokalKita from "./LogoLokalKita.jsx";

export default function Navbar() {
  const { user, keluar } = useAuth();
  // Jumlah keranjang dibaca langsung dari Context agar tidak perlu dioper lewat props
  const { totalJumlah } = useKeranjang();
  const navigate = useNavigate();

  function handleKeluar() {
    keluar();
    navigate("/masuk");
  }

  // Kelas NavLink memakai fungsi isActive supaya tab yang sedang dibuka tersorot otomatis
  const gayaPill = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all whitespace-nowrap ${
      isActive
        ? "bg-[#e6f7ed] text-[#115e38] shadow-xs"
        : "text-[#475569] hover:text-[#1d2430] hover:bg-slate-100/70"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#e2e8f0] bg-white/95 backdrop-blur-sm">
      {/* Flexbox dipakai di navbar agar logo, menu tengah, dan aksi kanan sejajar horizontal */}
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
      >
        <Link to="/" className="shrink-0" aria-label="Beranda Lokal Kita">
          <LogoLokalKita size="md" />
        </Link>

        {/* Pill navigation tengah untuk layar tablet & desktop */}
        <div className="nimbus-glass hidden items-center gap-1 rounded-full border border-[#e2e8f0] p-1.5 md:flex">
          <NavLink to="/" end className={gayaPill}>
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Beranda</span>
          </NavLink>
          <NavLink to="/katalog" className={gayaPill}>
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>Katalog</span>
          </NavLink>
        </div>

        {/* Aksi kanan: Keranjang & Auth */}
        <div className="flex items-center gap-2 sm:gap-3">
          <NavLink
            to="/keranjang"
            className={({ isActive }) =>
              `inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-sm font-semibold transition-colors whitespace-nowrap sm:px-3.5 ${
                isActive
                  ? "border-[#244b34] bg-[#244b34] text-white"
                  : "border-[#e2e8f0] bg-white text-[#1d2430] hover:border-[#cbd5e1] hover:bg-slate-50"
              }`
            }
          >
            <ShoppingBag className="h-4 w-4 sm:hidden" aria-hidden="true" />
            <span className="hidden sm:inline">Keranjang</span>
            <span
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#115e38] px-1.5 text-[11px] font-bold text-white"
              aria-label={`${totalJumlah} produk di keranjang`}
            >
              {totalJumlah}
            </span>
          </NavLink>

          {user ? (
            <div className="flex items-center gap-2">
              {user.role === "admin" && (
                <Link
                  to="/admin/umkm"
                  className="hidden rounded-xl border border-[#244b34]/20 bg-[#e6f7ed] px-3 py-2 text-xs font-semibold text-[#115e38] hover:bg-[#d1f0de] sm:inline-flex"
                >
                  Admin
                </Link>
              )}
              <button
                type="button"
                onClick={handleKeluar}
                className="inline-flex items-center rounded-xl bg-[#fef2f2] px-3 py-2 text-xs font-semibold text-[#b91c1c] transition-colors hover:bg-[#fee2e2] sm:px-3.5 sm:text-sm"
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link
              to="/masuk"
              className="inline-flex items-center rounded-xl bg-[#244b34] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1a3827]"
            >
              Masuk
            </Link>
          )}
        </div>
      </nav>

      {/* Navigasi ringkas untuk mobile agar tidak ada scroll horizontal */}
      <div className="flex items-center justify-center gap-2 border-t border-[#e2e8f0] bg-white px-4 py-2 md:hidden">
        <NavLink to="/" end className={gayaPill}>
          <Home className="h-4 w-4" aria-hidden="true" />
          <span>Beranda</span>
        </NavLink>
        <NavLink to="/katalog" className={gayaPill}>
          <LayoutGrid className="h-4 w-4" aria-hidden="true" />
          <span>Katalog</span>
        </NavLink>
      </div>
    </header>
  );
}
