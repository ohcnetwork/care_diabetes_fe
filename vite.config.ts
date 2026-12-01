import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    federation({
      name: "care_diabetes_fe",
      filename: "remoteEntry.js",
      exposes: {
        "./manifest": "./src/manifest.ts",
      },
      shared: [
        "react",
        "react-dom",
        // One router instance: the plug navigates with the host's router.
        "@tanstack/react-router",
      ],
    }),
    react(),
  ],
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
    modulePreload: {
      polyfill: false,
    },
    rollupOptions: {
      input: {
        main: "./src/index.ts",
      },
      output: {
        format: "esm",
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  preview: {
    port: Number(process.env.PORT) || 4173,
    strictPort: !!process.env.PORT,
    allowedHosts: true,
    host: "0.0.0.0",
    cors: true,
  },
});
