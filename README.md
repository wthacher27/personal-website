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
| Resume PDF | Nothing. `scripts/resume-pdf.mjs` prints the resume page with Chrome or Edge on every build |

Certifications update by themselves: the site rebuilds every day, so a new badge on Credly shows up within a
day. Badges you haven't accepted or made public, and expired ones, are left out. If Credly is down the build fails
and the live site keeps its last version.

The build also fails if the resume PDF runs past one page, so it never goes out with a stray second page. If a new
cert pushes it over, shorten a bullet in `src/components/resume.tsx`.

The screenshots use sample data. Add more shadcn components with `npx shadcn@latest add <name>`.

## Hosting (AWS Amplify)

Amplify builds and hosts the site from `main` using `amplify.yml`, which installs the libraries Chromium needs for the
resume PDF, runs `npm run build` and serves `dist`.

1. **Link previews:** in the Amplify app's environment variables, add `SITE_URL` set to the site's address, e.g.
   `https://main.<app-id>.amplifyapp.com` or your domain. Redeploy afterwards.
2. **Daily rebuild:** Amplify only builds on push, so new Credly badges wait for the next push unless you set this up.
   In the app's build settings, create an incoming webhook for `main` and copy its URL. In GitHub, go to Settings >
   Secrets and variables > Actions and add it as the secret `AMPLIFY_WEBHOOK_URL`. `.github/workflows/rebuild.yml`
   calls it every morning, and you can run it by hand from the Actions tab.

## Custom domain

1. Buy a domain. Buying it in Route 53 is easiest, because Amplify can then set up the DNS and certificate itself.
2. In Amplify, open Custom domains and add the domain. With another DNS provider, add the records it shows.
3. Change `SITE_URL` to the new address and redeploy. LinkedIn's
   [Post Inspector](https://www.linkedin.com/post-inspector/) shows what the link preview looks like.
