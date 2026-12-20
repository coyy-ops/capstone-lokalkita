import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Abaikan db.json supaya Vite tidak me-refresh halaman setiap kali
// json-server-auth menulis perubahan data (create/update/delete).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    watch: {
      ignored: ["**/db.json"],
    },
  },
});
