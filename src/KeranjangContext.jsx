import { createContext, useContext, useEffect, useState } from "react";

const KeranjangContext = createContext(null);
const KUNCI_KERANJANG = "lokalkita_keranjang";

function bacaKeranjangAwal() {
  try {
    const tersimpan = localStorage.getItem(KUNCI_KERANJANG);
    return tersimpan ? JSON.parse(tersimpan) : [];
  } catch {
    return [];
  }
}

export function KeranjangProvider({ children }) {
  // Yang disimpan cukup { id, jumlah } agar nama, harga, dan status selalu diambil terbaru dari server
  const [itemKeranjang, setItemKeranjang] = useState(bacaKeranjangAwal);

  useEffect(() => {
    // JSON.stringify karena localStorage hanya menerima teks
    localStorage.setItem(KUNCI_KERANJANG, JSON.stringify(itemKeranjang));
  }, [itemKeranjang]);

  function tambahKeKeranjang(produkId, tambahan = 1) {
    const idAngka = Number(produkId);
    setItemKeranjang((sebelumnya) => {
      const sudahAda = sebelumnya.find((item) => item.id === idAngka);
      if (sudahAda) {
        // Array baru dengan .map supaya React mendeteksi perubahan state dan me-render ulang
        return sebelumnya.map((item) =>
          item.id === idAngka
            ? { ...item, jumlah: item.jumlah + tambahan }
            : item
        );
      }
      return [...sebelumnya, { id: idAngka, jumlah: tambahan }];
    });
  }

  function ubahJumlah(produkId, jumlahBaru) {
    const idAngka = Number(produkId);
    if (jumlahBaru <= 0) {
      hapusDariKeranjang(idAngka);
      return;
    }
    setItemKeranjang((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === idAngka ? { ...item, jumlah: jumlahBaru } : item
      )
    );
  }

  function hapusDariKeranjang(produkId) {
    const idAngka = Number(produkId);
    setItemKeranjang((sebelumnya) =>
      sebelumnya.filter((item) => item.id !== idAngka)
    );
  }

  function kosongkanKeranjang() {
    setItemKeranjang([]);
  }

  // Dihitung langsung dari itemKeranjang agar badge di Navbar tidak pernah melenceng
  const totalJumlah = itemKeranjang.reduce((total, item) => total + item.jumlah, 0);

  return (
    <KeranjangContext
      value={{
        itemKeranjang,
        totalJumlah,
        tambahKeKeranjang,
        ubahJumlah,
        hapusDariKeranjang,
        kosongkanKeranjang,
      }}
    >
      {children}
    </KeranjangContext>
  );
}

export function useKeranjang() {
  return useContext(KeranjangContext);
}
