import { Navigate } from "react-router";
import { useAuth } from "../AuthContext.jsx";

export default function RuteTerlindungi({ children, hanyaAdmin = false }) {
  const { token, user } = useAuth();

  // replace mencegah tombol Back mengembalikan pengguna ke halaman yang ditolak
  if (!token) {
    return (
      <Navigate to={hanyaAdmin ? "/admin/masuk" : "/masuk"} replace />
    );
  }

  if (hanyaAdmin && user?.role !== "admin") {
    return <Navigate to="/admin/masuk" replace />;
  }

  return children;
}
