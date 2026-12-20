export const DAFTAR_KATEGORI = [
  "Makanan",
  "Kue & Roti",
  "Minuman",
  "Oleh-oleh",
  "Kerajinan",
];

export const DAFTAR_KECAMATAN = [
  "Bungus Teluk Kabung",
  "Koto Tangah",
  "Kuranji",
  "Lubuk Begalung",
  "Lubuk Kilangan",
  "Nanggalo",
  "Padang Barat",
  "Padang Selatan",
  "Padang Timur",
  "Padang Utara",
  "Pauh",
];

export const DAFTAR_STATUS_PRODUK = [
  "Ready Stock",
  "Limited Stock",
  "Pre-order",
  "Out of Stock",
];

export function formatRupiah(angka) {
  return "Rp" + Number(angka || 0).toLocaleString("id-ID");
}

export function buatInisial(nama) {
  if (!nama) return "LK";
  const kata = nama.trim().split(/\s+/);
  if (kata.length === 1) return kata[0].slice(0, 2).toUpperCase();
  return (kata[0][0] + kata[1][0]).toUpperCase();
}
