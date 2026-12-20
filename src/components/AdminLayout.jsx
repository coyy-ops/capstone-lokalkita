import { Link, NavLink, useNavigate } from "react-router";
import { LayoutGrid, LogOut, Menu, Store, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../AuthContext.jsx";
import LogoLokalKita from "./LogoLokalKita.jsx";

export default function AdminLayout({ children }) {
  const { user, keluar } = useAuth();
  const navigate = useNavigate();
  const [sidebarTerbuka, setSidebarTerbuka] = useState(false);

  function handleKeluar() {
    keluar();
    navigate("/admin/masuk");
  }

  const gayaMenu = ({ isActive }) =>
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-[#244b34] text-white"
        : "text-slate-300 hover:bg-white/5 hover:text-white"
    }`;

  const isiSidebar = (
    <div className="flex h-full flex-col justify-between bg-[#18202c] text-white">
      <div>
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link to="/admin/umkm" onClick={() => setSidebarTerbuka(false)}>
            <LogoLokalKita dark size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarTerbuka(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Tutup menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="p-3" aria-label="Navigasi dashboard admin">
          <p className="mb-2 px-3 pt-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
            Dashboard
          </p>
          <div className="space-y-1">
            <NavLink
              to="/admin/umkm"
              onClick={() => setSidebarTerbuka(false)}
              className={gayaMenu}
            >
              <Store className="h-4 w-4" aria-hidden="true" />
              <span>Daftar UMKM</span>
            </NavLink>
            <NavLink
              to="/admin/produk"
              onClick={() => setSidebarTerbuka(false)}
              className={gayaMenu}
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              <span>Daftar Produk</span>
            </NavLink>
          </div>
        </nav>
      </div>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 px-1">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#115e38] text-xs font-bold text-white">
            AD
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user?.nama || "Admin LokalKita"}
            </p>
            <p className="truncate text-xs text-slate-400">
              {user?.email || "admin@lokalkita.id"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleKeluar}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b262b] px-3 py-2 text-sm font-semibold text-[#fca5a5] transition-colors hover:bg-[#4b2f35]"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Keluar</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#f8fafc]">
      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 lg:block">{isiSidebar}</aside>

      {/* Drawer mobile */}
      {sidebarTerbuka && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">{isiSidebar}</div>
          <button
            type="button"
            aria-label="Tutup latar menu"
            className="flex-1 bg-black/50"
            onClick={() => setSidebarTerbuka(false)}
          />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar ringkas khusus mobile */}
        <header className="flex h-14 items-center justify-between border-b border-[#e2e8f0] bg-[#18202c] px-4 text-white lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarTerbuka(true)}
            className="rounded-lg p-1.5 hover:bg-white/10"
            aria-label="Buka menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <LogoLokalKita dark size="sm" />
          <div className="w-8" />
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
