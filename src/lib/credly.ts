// Pulled from Credly once per build. If Credly is down the build fails, so the live site keeps its last version.
// ponytail: first page only (48 badges), follow metadata.next_page_url past that
const res = await fetch("https://www.credly.com/users/william-thacher/badges.json")
if (!res.ok) throw new Error(`Credly returned ${res.status}`)
const today = new Date().toISOString().slice(0, 10)

export type Cert = { id: string; name: string; issuer: string; date: string; image: string }

export const badges: Cert[] = (await res.json()).data
  .filter((b: any) => b.public && b.state === "accepted" && !(b.expires_at_date && b.expires_at_date < today))
  .map((b: any) => ({
    id: b.id,
    name: b.badge_template.name,
    issuer: b.issuer.entities.map((e: any) => e.entity.name).join(", "),
    date: b.issued_at_date,
    image: b.image_url,
  }))

export const monthYear = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })
