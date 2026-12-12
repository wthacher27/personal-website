// Prints the built resume page to public/resume.pdf with Chrome or Edge. Run with `npm run pdf`.
// Amplify's build machine can't run Chrome, so the PDF is committed and .github/workflows/resume-pdf.yml keeps it current.
import { copyFileSync, writeFileSync } from "node:fs"
import { preview } from "astro"
import { chromium } from "playwright-core"

const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch({ channel: "msedge" }))
const server = await preview({ server: { port: 4329 }, logLevel: "error" })
try {
  const page = await browser.newPage()
  await page.goto("http://localhost:4329/resume.html", { waitUntil: "networkidle" })
  const pdf = (await page.pdf({ format: "Letter", margin: { top: "0.4in", bottom: "0.4in", left: "0.5in", right: "0.5in" } }))
    .toString("latin1")
    // Fixed timestamps (same length) so the file only changes when the resume does
    .replace(/\/(CreationDate|ModDate) \(D:[^)]*\)/g, "/$1 (D:20260101000000+00'00')")
  const pages = pdf.match(/\/Type\s*\/Page\b/g).length
  if (pages !== 1) throw new Error(`resume.pdf is ${pages} pages, trim the resume to fit one`)
  writeFileSync("public/resume.pdf", pdf, "latin1")
  copyFileSync("public/resume.pdf", "dist/resume.pdf")
} finally {
  await browser.close()
  await server.stop()
}
