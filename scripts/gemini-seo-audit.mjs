#!/usr/bin/env node

/**
 * Programmatic Gemini SEO & Indexing Intelligence Check
 * Uses GEMINI_API_KEY (from environment) to evaluate sitemap coverage,
 * agent-discovery endpoints, and Pune Real Estate SERP recommendations.
 */

import fs from 'fs';

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.log('[Gemini SEO] GEMINI_API_KEY not set; skipping AI SERP audit.');
  process.exit(0);
}

async function getSitemapCount() {
  const localSitemap = 'out/sitemap.xml';
  if (fs.existsSync(localSitemap)) {
    const xml = fs.readFileSync(localSitemap, 'utf8');
    return {
      source: 'local (out/sitemap.xml)',
      count: (xml.match(/<loc>/g) || []).length,
    };
  }

  for (const url of [
    'https://koltepatil.digital/sitemap.xml',
    'https://koltepatilthereserve.pages.dev/sitemap.xml',
  ]) {
    try {
      const res = await fetch(url);
      if (res.ok) {
        const xml = await res.text();
        return {
          source: url,
          count: (xml.match(/<loc>/g) || []).length,
        };
      }
    } catch {
      // try fallback origin
    }
  }
  return { source: 'unavailable', count: 0 };
}

async function main() {
  const sitemap = await getSitemapCount();

  const prompt = `Audit this SEO & AI-discovery setup for https://koltepatil.digital/ (The Reserve by Kolte-Patil, Vyana Phase 1, Vadgaon Khurd, Sinhgad Road, Pune, MahaRERA PM1261012600748):
- Canonical apex URL: https://koltepatil.digital/
- Sitemap URLs (${sitemap.source}): ${sitemap.count}
- RSS/Atom feeds: /rss.xml and /feed.xml
- AI Discovery: /llms.txt, /.well-known/api-catalog, /.well-known/agent-card.json, /.well-known/mcp/server-card.json, WebMCP
- Edge: Cloudflare Pages + HTMLRewriter + seo-guardian Worker + IndexNow + Google Search Console API
Give 3 concise, high-impact Google Search & AI Overviews ranking actions for Pune real estate.`;

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${encodeURIComponent(API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 300 },
      }),
    }
  );

  if (!res.ok) {
    console.warn('[Gemini SEO] API returned status:', res.status);
    process.exit(0);
  }
  const data = await res.json();
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
  console.log(`[Gemini SEO Audit] Sitemap=${sitemap.count} (${sitemap.source})`);
  console.log('[Gemini SEO Recommendations]\n' + text);

  if (process.env.GITHUB_STEP_SUMMARY && text) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      `### Gemini SEO & SERP Intelligence Audit\n- **Sitemap**: ${sitemap.count} URLs (${sitemap.source})\n\n${text}\n\n`
    );
  }
}

main().catch((err) => {
  console.warn('[Gemini SEO] Non-fatal error:', err.message);
});
