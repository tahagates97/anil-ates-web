import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// Static HTML only. No Cloudflare adapter and no server runtime.
export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
});
