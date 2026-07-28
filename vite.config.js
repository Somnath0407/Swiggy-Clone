import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // Mirrors production: /api/dapi/... → https://www.swiggy.com/dapi/...
      "/api/dapi": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/dapi/, "/dapi"),
      },
      // Mirrors production: /api/mapi/... → https://www.swiggy.com/mapi/...
      "/api/mapi": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/api\/mapi/, "/mapi"),
      },
    },
  },
});

