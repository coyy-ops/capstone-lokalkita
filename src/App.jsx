import { Navigate, Outlet, Route, Routes } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import AdminLayout from "./components/AdminLayout.jsx";
import RuteTerlindungi from "./components/RuteTerlindungi.jsx";

import HalamanBeranda from "./pages/HalamanBeranda.jsx";
import HalamanKatalog from "./pages/HalamanKatalog.jsx";
import HalamanDetailProduk from "./pages/HalamanDetailProduk.jsx";
import HalamanProfilUmkm from "./pages/HalamanProfilUmkm.jsx";
import HalamanKeranjang from "./pages/HalamanKeranjang.jsx";
import HalamanMasuk from "./pages/HalamanMasuk.jsx";
import HalamanDaftar from "./pages/HalamanDaftar.jsx";
import HalamanTidakDitemukan from "./pages/HalamanTidakDitemukan.jsx";

import HalamanMasukAdmin from "./pages/admin/HalamanMasukAdmin.jsx";
import HalamanAdminUmkm from "./pages/admin/HalamanAdminUmkm.jsx";
import HalamanFormUmkm from "./pages/admin/HalamanFormUmkm.jsx";
import HalamanAdminProduk from "./pages/admin/HalamanAdminProduk.jsx";
import HalamanFormProduk from "./pages/admin/HalamanFormProduk.jsx";

function LayoutKonsumen() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function LayoutAdminTerlindungi() {
  return (
    <RuteTerlindungi hanyaAdmin>
      <AdminLayout>
        <Outlet />
      </AdminLayout>
    </RuteTerlindungi>
  );
}

export default function App() {
  return (
    <Routes>
      {/* Halaman autentikasi tampil penuh tanpa navbar & footer konsumen */}
      <Route path="/masuk" element={<HalamanMasuk />} />
      <Route path="/daftar" element={<HalamanDaftar />} />
      <Route path="/admin/masuk" element={<HalamanMasukAdmin />} />

      {/* Halaman Konsumen */}
      <Route element={<LayoutKonsumen />}>
        <Route path="/" element={<HalamanBeranda />} />
        <Route path="/katalog" element={<HalamanKatalog />} />
        <Route path="/produk/:id" element={<HalamanDetailProduk />} />
        <Route path="/umkm/:id" element={<HalamanProfilUmkm />} />
        <Route path="/keranjang" element={<HalamanKeranjang />} />
        <Route path="*" element={<HalamanTidakDitemukan />} />
      </Route>

      {/* Halaman Super Admin (terkunci) */}
      <Route path="/admin" element={<LayoutAdminTerlindungi />}>
        <Route index element={<Navigate to="/admin/umkm" replace />} />
        <Route path="umkm" element={<HalamanAdminUmkm />} />
        <Route path="umkm/tambah" element={<HalamanFormUmkm />} />
        <Route path="umkm/edit/:id" element={<HalamanFormUmkm />} />
        <Route path="produk" element={<HalamanAdminProduk />} />
        <Route path="produk/tambah" element={<HalamanFormProduk />} />
        <Route path="produk/edit/:id" element={<HalamanFormProduk />} />
      </Route>
    </Routes>
  );
}
