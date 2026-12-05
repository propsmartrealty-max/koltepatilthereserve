# The Reserve by Kolte Patil — Official Portal

Official Next.js static export portal for **The Reserve by Kolte-Patil (Vyana Phase 1)** at Vadgaon Khurd, Sinhgad Road, Pune (`MahaRERA: PM1261012600748`).

- **Canonical Production URL**: https://thereserve.koltepatil.digital
- **Hosting & Edge**: Cloudflare Pages (`koltepatilthereserve`) + Cloudflare DNS/CDN

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:4000](http://localhost:4000) in your browser.

## Production Build & Quality Checks

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The static export is generated in `out/` along with `public/rss.xml` and `public/feed.xml` via `scripts/generate-rss-feed.mjs`, and deployed automatically to Cloudflare Pages from `main`.
