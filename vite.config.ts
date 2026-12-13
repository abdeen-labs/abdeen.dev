import { cloudflare } from "@cloudflare/vite-plugin";
import { defineConfig } from "vite";

export default defineConfig({
  // The static export from `bun run build`.
  publicDir: "out",
  plugins: [cloudflare()],
});
