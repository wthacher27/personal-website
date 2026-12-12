// Prints the built resume page to dist/resume.pdf. Uses Chrome or Edge if the machine has one (GitHub runners have
// Chrome), otherwise downloads Playwright's Chromium for build hosts that have neither.
import { execSync } from "node:child_process"
import { preview } from "astro"
import { chromium } from "playwright-core"

const launch = (channel) => chromium.launch(channel ? { channel } : {})
const browser = await launch("chrome")
  .catch(() => launch("msedge"))
  .catch(() => {
    execSync("npx playwright-core install chromium-headless-shell", { stdio: "inherit" })
    return launch()
  })
const server = await preview({ server: { port: 4329 }, logLevel: "error" })
try {
  const page = await browser.newPage()
  await page.goto("http://localhost:4329/resume.html", { waitUntil: "networkidle" })
  const pdf = await page.pdf({ path: "dist/resume.pdf", format: "Letter", margin: { top: "0.4in", bottom: "0.4in", left: "0.5in", right: "0.5in" } })
  const pages = pdf.toString("latin1").match(/\/Type\s*\/Page\b/g).length
  if (pages !== 1) throw new Error(`resume.pdf is ${pages} pages, trim the resume to fit one`)
} finally {
  await browser.close()
  await server.stop()
}
