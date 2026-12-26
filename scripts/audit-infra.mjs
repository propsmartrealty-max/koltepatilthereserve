#!/usr/bin/env node

/**
 * Programmatic Infrastructure, Cloudflare Edge, Google SEO & Feed Audit
 * Verifies live HTTP status, canonical redirects, edge headers, robots.txt,
 * sitemap.xml, RSS/Atom feeds, and HTMLRewriter edge middleware.
 */

import https from 'https';
import http from 'http';

const CANONICAL_HOST = 'koltepatil.digital';
const REDIRECT_HOSTS = ['www.koltepatil.digital', 'thereserve.koltepatil.digital'];

function requestHeaders(url) {
  return new Promise((resolve) => {
    const client = url.startsWith('https://') ? https : http;
    const req = client.request(url, { method: 'HEAD' }, (res) => {
      resolve({
        url,
        status: res.statusCode,
        location: res.headers.location || null,
        server: res.headers.server || null,
        hsts: res.headers['strict-transport-security'] || null,
        nosniff: res.headers['x-content-type-options'] || null,
        edgeEngine: res.headers['x-edge-engine'] || null,
        contentType: res.headers['content-type'] || null,
      });
    });
    req.on('error', (err) => resolve({ url, error: err.message }));
    req.end();
  });
}

async function main() {
  let failures = 0;

  // 1. Canonical HTTPS 200 & Edge Hardening
  const root = await requestHeaders(`https://${CANONICAL_HOST}/`);
  const okRoot = root.status === 200 && Boolean(root.hsts) && root.nosniff === 'nosniff';
  console.log(`[Canonical] ${root.url} -> ${root.status} (HSTS=${Boolean(root.hsts)}, nosniff=${root.nosniff}, Edge=${root.edgeEngine || 'pending'})`);
  if (!okRoot) failures++;

  // 2. HTTP -> HTTPS + Redirect Hosts (www & legacy subdomain)
  for (const host of [CANONICAL_HOST, ...REDIRECT_HOSTS]) {
    const httpRes = await requestHeaders(`http://${host}/`);
    console.log(`[HTTP->HTTPS] ${httpRes.url} -> ${httpRes.status} (${httpRes.location})`);
    if (httpRes.status !== 301) failures++;
  }
  for (const host of REDIRECT_HOSTS) {
    const httpsRes = await requestHeaders(`https://${host}/`);
    const valid = httpsRes.status === 301 && httpsRes.location === `https://${CANONICAL_HOST}/`;
    console.log(`[301 Redirect] ${httpsRes.url} -> ${httpsRes.status} (${httpsRes.location})`);
    if (!valid) failures++;
  }

  // 3. Google SEO & Syndication Endpoints
  const seoEndpoints = ['/sitemap.xml', '/robots.txt', '/rss.xml', '/feed.xml', '/llms.txt', '/koltepatilthereserve2026.txt'];
  for (const path of seoEndpoints) {
    const res = await requestHeaders(`https://${CANONICAL_HOST}${path}`);
    console.log(`[SEO Endpoint] ${res.url} -> ${res.status} (${res.contentType})`);
    if (res.status !== 200) failures++;
  }

  if (failures > 0) {
    console.error(`[Infra Audit] Failed with ${failures} issue(s).`);
    process.exit(1);
  }
  console.log('[Infra Audit] All DNS, 301 redirects, TLS/HSTS headers, and Google SEO endpoints passed.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
