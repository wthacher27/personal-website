# personal-website

My personal site, built with Astro, React, Tailwind and shadcn/ui. It builds to plain HTML and CSS.

```
npm install
npm run dev       # http://localhost:4321
npm run build     # type-checks, then writes the site to dist/
```

## Update the "Try my game" link

The button goes to the Stock Market Guesser repo because the game isn't hosted yet. Once it is:

1. Get the public URL. If it's self-hosted with Tailscale, `tailscale funnel status` prints it. The steps are in the
   [game's README](https://github.com/wthacher27/Stock-market-guesser#self-host-on-a-spare-pc-free).
2. In `src/components/home.tsx`, change `gameUrl` near the top to that URL:
   ```ts
   const gameUrl = "https://<machine>.<tailnet>.ts.net"
   ```
3. Push to `main`.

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

The screenshots use sample data. Add more shadcn components with `npx shadcn@latest add <name>`.

## Deploy to AWS

`.github/workflows/deploy.yml` builds the site on every push to `main`. Once the variables below are set, it also
uploads to S3 and clears the CloudFront cache. It logs in through GitHub's OIDC provider, so there are no AWS keys to store.

1. **S3:** create a bucket used only for this site, with public access blocked. The deploy deletes files in it that
   aren't part of the site.
2. **CloudFront:** create a distribution with that bucket as its origin, using origin access control. Set the default
   root object to `index.html`.
3. **IAM identity provider:** add an OpenID Connect provider with the URL `https://token.actions.githubusercontent.com`
   and the audience `sts.amazonaws.com`.
4. **IAM role:** create a role with this trust policy:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Allow",
       "Principal": { "Federated": "arn:aws:iam::<account-id>:oidc-provider/token.actions.githubusercontent.com" },
       "Action": "sts:AssumeRoleWithWebIdentity",
       "Condition": { "StringEquals": {
         "token.actions.githubusercontent.com:aud": "sts.amazonaws.com",
         "token.actions.githubusercontent.com:sub": "repo:wthacher27/personal-website:ref:refs/heads/main"
       } }
     }]
   }
   ```
   and these permissions:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       { "Effect": "Allow", "Action": "s3:ListBucket", "Resource": "arn:aws:s3:::<bucket>" },
       { "Effect": "Allow", "Action": ["s3:PutObject", "s3:DeleteObject"], "Resource": "arn:aws:s3:::<bucket>/*" },
       { "Effect": "Allow", "Action": "cloudfront:CreateInvalidation", "Resource": "arn:aws:cloudfront::<account-id>:distribution/<distribution-id>" }
     ]
   }
   ```
5. **GitHub:** in Settings > Secrets and variables > Actions > Variables, add:

   | Variable | Value |
   |---|---|
   | `AWS_ROLE_ARN` | the role's ARN |
   | `AWS_REGION` | the bucket's region, e.g. `us-east-1` |
   | `S3_BUCKET` | the bucket name |
   | `CLOUDFRONT_ID` | the distribution ID |
   | `SITE_URL` | the site's address, e.g. `https://example.com` |

## Custom domain

1. Buy a domain.
2. In AWS Certificate Manager, request a certificate for it. It has to be in `us-east-1` for CloudFront to use it.
   Add the DNS record it asks for.
3. In the CloudFront distribution, add the domain as an alternate domain name and pick the certificate.
4. Point the domain at the distribution with a Route 53 alias record, or a CNAME/ALIAS record at another DNS provider.
5. Set `SITE_URL` to the new address and re-run the deploy. Link previews on LinkedIn and in messages need it.
   LinkedIn's [Post Inspector](https://www.linkedin.com/post-inspector/) shows what the preview looks like.
