import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

const KUNCI_TOKEN = "lokalkita_token";
const KUNCI_USER = "lokalkita_user";

function bacaUserAwal() {
  try {
    const tersimpan = localStorage.getItem(KUNCI_USER);
    return tersimpan ? JSON.parse(tersimpan) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  // Status login dibaca dari localStorage supaya sesi tetap bertahan setelah refresh
  const [token, setToken] = useState(() => localStorage.getItem(KUNCI_TOKEN));
  const [user, setUser] = useState(bacaUserAwal);

  function masuk(tokenBaru, dataUser) {
    // JSON.stringify diperlukan karena localStorage hanya bisa menyimpan string
    localStorage.setItem(KUNCI_TOKEN, tokenBaru);
    localStorage.setItem(KUNCI_USER, JSON.stringify(dataUser));
    setToken(tokenBaru);
    setUser(dataUser);
  }

  function keluar() {
    localStorage.removeItem(KUNCI_TOKEN);
    localStorage.removeItem(KUNCI_USER);
    setToken(null);
    setUser(null);
  }

  // Gaya React 19: langsung gunakan <AuthContext value={...}> tanpa .Provider
  return (
    <AuthContext value={{ token, user, masuk, keluar }}>
      {children}
    </AuthContext>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
