import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),

    VitePWA({
      registerType: "autoUpdate",

      // Enable the service worker during `npm run dev` too, so the install
      // prompt can appear on localhost while developing.
      devOptions: { enabled: true },

      includeAssets: ["favicon.ico", "apple-touch-icon.png"],

      manifest: {
        name: "CHZ Exchange",
        short_name: "CHZ Exchange",
        description: "CHZ Exchange",

        theme_color: "#0a0a0a",
        background_color: "#0a0a0a",

        display: "standalone",
        orientation: "portrait",

        scope: "/",
        start_url: "/",

        icons: [
          {
            src: "icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          {
            src: "icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable",
          },
        ],
      },
    }),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
  },
});
