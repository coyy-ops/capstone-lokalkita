import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { AuthProvider } from "./AuthContext.jsx";
import { KeranjangProvider } from "./KeranjangContext.jsx";
import App from "./App.jsx";
import "./index.css";

// Urutan pembungkus sesuai arsitektur modul: StrictMode -> BrowserRouter -> AuthProvider -> KeranjangProvider -> App
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <KeranjangProvider>
          <App />
        </KeranjangProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
