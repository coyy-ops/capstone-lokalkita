# Lokal Kita — Katalog UMKM Kota Padang

Aplikasi web frontend **Lokal Kita** (Capstone Project) yang dibangun dengan React, Vite, Tailwind CSS v4, React Router, dan mock server `json-server-auth`.

## Fitur Utama

### Konsumen
- **Beranda** (`/`) — Hero banner, pencarian cepat, sorotan wilayah populer (Kec. Pauh), filter kategori, dan produk UMKM pilihan.
- **Katalog Produk** (`/katalog`) — Pencarian real-time, filter kecamatan, filter kategori, dan tombol reset.
- **Detail Produk** (`/produk/:id`) — Informasi lengkap produk, status stok (`Ready Stock`, `Limited Stock`, `Pre-order`, `Out of Stock`), tautan ke profil UMKM, dan tambah ke keranjang.
- **Profil UMKM** (`/umkm/:id`) — Identitas usaha, cerita usaha, tombol chat WhatsApp, dan katalog produk UMKM terkait.
- **Keranjang Belanja** (`/keranjang`) — Dikelompokkan per UMKM dengan perhitungan subtotal dan tombol **Pesan via WhatsApp**. Data keranjang tersimpan di `localStorage`.
- **Masuk & Daftar** (`/masuk`, `/daftar`) — Autentikasi berbasis token JWT lewat `AuthContext`.

### Super Admin (Terkunci)
- **Login Admin** (`/admin/masuk`)
- **Daftar UMKM** (`/admin/umkm`) — Ringkasan metrik, grafik produk per UMKM, diagram status kemitraan, pencarian, dan toggle status aktif/nonaktif.
- **Form Tambah / Edit UMKM** (`/admin/umkm/tambah`, `/admin/umkm/edit/:id`)
- **Daftar Produk** (`/admin/produk`) — Ringkasan stok, grafik produk per kategori, filter status, pencarian, dan hapus produk.
- **Form Tambah / Edit Produk** (`/admin/produk/tambah`, `/admin/produk/edit/:id`)

## Cara Menjalankan

1. Pasang dependensi:
   ```bash
   npm install
   ```
   *(Di PowerShell Windows jika `npm.ps1` diblokir, gunakan `npm.cmd install`.)*

2. Salin konfigurasi environment:
   ```bash
   copy .env.example .env.local
   ```

3. Jalankan server data tiruan di terminal pertama:
   ```bash
   npm run server
   ```
   Server API aktif di `http://localhost:3001`.

4. Jalankan frontend di terminal kedua:
   ```bash
   npm run dev
   ```
   Buka alamat yang tampil di terminal (biasanya `http://localhost:5173`).

## Build Produksi

```bash
npm run build
```

File `vercel.json` sudah disiapkan agar rute SPA seperti `/katalog` atau `/produk/1` tetap bisa dibuka langsung setelah di-deploy ke Vercel.
