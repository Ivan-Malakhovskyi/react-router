import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

//! IF you are using routes like react router add base: /Repo_name/
//! https://vite.dev/guide/static-deploy#github-pages
const doAlias = (path = "") => fileURLToPath(new URL(path, import.meta.url));

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "/react-router/",
  resolve: {
    alias: {
      "@": doAlias("./src"),
      // "@core": doAlias("./"),
    },
  },
});
