#!/usr/bin/env node

/**
 * Programmatic Gemini SEO & Indexing Intelligence Check
 * Uses GEMINI_API_KEY (from environment) to evaluate sitemap coverage and
 * generate fresh Pune Real Estate SERP recommendations without storing secrets.
 */

import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.log('[Gemini SEO] GEMINI_API_KEY not set; skipping AI SERP audit.');
  process.exit(0);
}

async function main() {
  const sitemapPath = 'out/sitemap.xml';
  const urlCount = fs.existsSync(sitemapPath)
    ? (fs.readFileSync(sitemapPath, 'utf8').match(/<loc>/g) || []).length
    : 0;

  const prompt = `Audit this SEO setup for https://koltepatil.digital/ (The Reserve by Kolte-Patil, Vyana Phase 1, Vadgaon Khurd, Sinhgad Road, Pune, MahaRERA PM1261012600748):
- Canonical apex URL: https://koltepatil.digital/
- Sitemap URLs: ${urlCount}
- RSS/Atom feeds: /rss.xml and /feed.xml
- Edge: Cloudflare Pages + HTMLRewriter + IndexNow
Give 3 concise, high-impact Google Search ranking actions for Pune real estate.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 250 },
      }),
    }
  );

  if (!res.ok) {
    console.warn('[Gemini SEO] API returned status:', res.status);
    process.exit(0);
  }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  console.log('[Gemini SEO Recommendations]\n' + text);
}

main().catch((err) => {
  console.warn('[Gemini SEO] Non-fatal error:', err.message);
});
