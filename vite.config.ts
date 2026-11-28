import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

// TanStack Start + React + Tailwind v4 on Vite.
// Order matters: tanstackStart() first, then nitro() (production builds only), then viteReact().
export default defineConfig(({ command }) => ({
  resolve: {
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/react-router",
    ],
  },
  css: { transformer: "lightningcss" },
  plugins: [
    tailwindcss(),
    tsconfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Use src/server.ts (our SSR error wrapper) as the server entry.
      server: { entry: "server" },
    }),
    // Nitro picks the deployment target automatically (Vercel, Netlify, Cloudflare, Node, ...).
    // Pin one with nitro({ preset: "vercel" }) if you want to be explicit.
    ...(command === "build" ? [nitro()] : []),
    viteReact(),
  ],
}));
