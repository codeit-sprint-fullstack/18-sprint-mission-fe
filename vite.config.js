import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react()],
  resolve: {
    alias: {
      // @로 시작하는 경로는 src 폴더에서 찾으라고 vite에게 알려주는 설정
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
