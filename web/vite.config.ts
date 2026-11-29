import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import faviconPlugin from "vite-plugin-favicon-generator";

export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  base: "/tv-shows-explorer/",
  server: {
    proxy: {
      "/api": {
        target: "http://127.0.0.1:3001",
      },
    },
  },
  plugins: [
    react(),
    faviconPlugin({
      source: "src/assets/favicon-source.png",
      outputDir: "public/favicons",
      publicPath: "/favicons",
      appName: "TV Shows Explorer",
      appShortName: "TV Shows",
      appDescription: "Поиск сериалов в TVmaze",
      theme_color: "#1f1f24",
      background: "#1f1f24",
      icons: {
        android: true,
        appleIcon: true,
        appleStartup: false,
        favicons: true,
        windows: true,
        yandex: true,
      },
    }),
  ],
});
