// Standard TanStack Start + Vite configuration (no vendor wrapper).
//
// Replaces @lovable.dev/vite-tanstack-config with the equivalent explicit plugin
// setup it applied outside the Lovable sandbox: Tailwind, tsconfig paths,
// TanStack Start (with server-only import protection), Nitro (build only),
// React, the `@` alias, React/TanStack Query dedupe and the lightningcss
// transformer. Lovable-only pieces (asset proxy to *.lovable.app, sandbox HMR
// gate, dev-server bridge, editor devtools) are intentionally not carried over.
//
// Nitro picks its deployment preset automatically: on Vercel it detects the
// environment and emits Vercel Build Output (.vercel/output); locally it emits
// a Node server in .output/. Override with NITRO_PRESET if ever needed.
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  plugins: [
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      importProtection: {
        behavior: "error",
        client: {
          files: ["**/server/**"],
          specifiers: ["server-only"],
        },
      },
      // Use src/server.ts (our SSR error wrapper) as the server entry.
      server: { entry: "server" },
    }),
    ...(command === "build" ? [nitro()] : []),
    viteReact(),
  ],
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
  },
  server: {
    host: "::",
    port: 8080,
  },
}));
