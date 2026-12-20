// Alamat server dibaca dari file .env.local agar saat deploy ke Vercel atau
// ganti ke server Back-End asli, cukup ubah variabel environment tanpa mengedit kode.
const ALAMAT_SERVER =
  import.meta.env.VITE_ALAMAT_SERVER || "http://localhost:3001";

export const ALAMAT_UMKM = `${ALAMAT_SERVER}/umkm`;
export const ALAMAT_PRODUK = `${ALAMAT_SERVER}/produk`;
export const ALAMAT_MASUK = `${ALAMAT_SERVER}/login`;
export const ALAMAT_DAFTAR = `${ALAMAT_SERVER}/register`;
