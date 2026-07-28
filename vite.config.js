import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/dapi": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: false,
      },
      "/mapi": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});

