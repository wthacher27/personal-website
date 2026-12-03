import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  // e.g. https://example.com, set as a repo variable for deploys. Used for link previews
  site: process.env.SITE_URL || undefined,
  // Emits resume.html instead of resume/index.html, so it works on plain S3 + CloudFront
  build: { format: "file" },
  vite: { plugins: [tailwindcss()] },
  integrations: [react()],
})
