# personal-website

My personal site, built with Astro, React, Tailwind and shadcn/ui. It builds to plain HTML and CSS.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then writes the site to dist/
```

## Update the "Try my game" link

The button goes to https://18-227-14-58.sslip.io/. If the game moves (new server IP or a real domain):

1. In `src/components/home.tsx`, change `gameUrl` near the top to the new URL:
   ```ts
   const gameUrl = "https://new-url.example.com/"
   ```
2. Push to `main`.

## Where things are

| To change | Edit |
|---|---|
| Intro, projects | `src/components/home.tsx` |
| Resume | `src/components/resume.tsx` |
| Posts written by SLM-Linked | `src/data/slm-posts.json` |
| Project screenshots | `src/assets/` (1500 x 900) |
| Colors and fonts | `src/styles/global.css` |
| Header, footer, page metadata | `src/layouts/main.astro` |
| Link preview image | `public/og.png` (1200 x 630) |
| Tab icon | `public/favicon.svg` |
| Certifications | Nothing. They come from your public Credly profile (`src/lib/credly.ts`) |
| Resume PDF | Nothing. It's `public/resume.pdf`, remade by GitHub Actions (see below) |

Certifications come from your public Credly profile. Badges you haven't accepted or made public, and expired ones, are
left out. If Credly is down the build fails and the live site keeps its last version.

**Resume PDF:** Amplify's build machine can't run Chrome, so the PDF is committed. `.github/workflows/resume-pdf.yml`
remakes it with Chrome on every push and every morning, and commits it only when it changed. A new Credly badge
changes it, so that commit also makes Amplify rebuild and the trophy case picks up the badge within a day. Run
`git pull` before your next push when that happens. To remake it yourself, run `npm run pdf` (needs Chrome or Edge).
It fails if the resume runs past one page; shorten a bullet in `src/components/resume.tsx` if a new cert pushes it over.

The screenshots use sample data. Add more shadcn components with `npx shadcn@latest add <name>`.

## Hosting (AWS Amplify)

Amplify builds and hosts the site from `main` using `amplify.yml`: `npm ci`, `npm run build`, and it serves `dist`.

**Link previews:** in the Amplify app's environment variables, add `SITE_URL` set to the site's address, e.g.
`https://main.<app-id>.amplifyapp.com` or your domain. Redeploy afterwards.

## Custom domain

1. Buy a domain. Buying it in Route 53 is easiest, because Amplify can then set up the DNS and certificate itself.
2. In Amplify, open Custom domains and add the domain. With another DNS provider, add the records it shows.
3. Change `SITE_URL` to the new address and redeploy. LinkedIn's
   [Post Inspector](https://www.linkedin.com/post-inspector/) shows what the link preview looks like.
