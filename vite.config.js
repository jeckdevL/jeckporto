import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    chunkSizeWarningLimit: 800,
    rolldownOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, "/")
          if (!normalized.includes("/node_modules/")) return

          if (
            normalized.includes("/node_modules/react/") ||
            normalized.includes("/node_modules/react-dom/") ||
            normalized.includes("/node_modules/react-router")
          ) {
            return "vendor-react"
          }
          if (
            normalized.includes("/node_modules/motion/") ||
            normalized.includes("/node_modules/framer-motion/")
          ) {
            return "vendor-motion"
          }
          if (normalized.includes("/node_modules/@supabase/")) {
            return "vendor-supabase"
          }
          if (normalized.includes("/node_modules/lucide-react/")) {
            return "vendor-icons"
          }
        },
      },
    },
  },
  server: {
    host: "0.0.0.0",
    port: 5173,
  },
  preview: {
    host: "0.0.0.0",
    port: 4173,
    stringPort: true,
    allowedHosts: ["host.docker.internal"],
  },
})