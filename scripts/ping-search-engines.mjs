#!/usr/bin/env node

/**
 * Antigravity Automated Search Engine Indexing Dispatcher
 * Submits the latest sitemap URLs to:
 * 1. Google Search Console Sitemap Ping Endpoint
 * 2. IndexNow Protocol (Bing, Yahoo, Yandex, Naver, Seznam)
 */

import https from 'https';
import crypto from 'crypto';

const DOMAIN = 'koltepatil.digital';
const BASE_URL = `https://${DOMAIN}`;
const SITEMAP_URL = `${BASE_URL}/sitemap.xml`;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || 'koltepatilthereserve2026';

const HIGH_PRIORITY_URLS = [
  `${BASE_URL}/`,
  `${BASE_URL}/vyana`,
  `${BASE_URL}/kolte-patil-vyana-the-reserve`,
  `${BASE_URL}/kolte-patil-the-reserve-sinhgad-road`,
  `${BASE_URL}/kolte-patil-the-reserve-2-bhk`,
  `${BASE_URL}/kolte-patil-the-reserve-3-bhk`,
  `${BASE_URL}/kolte-patil-the-reserve-review`,
  `${BASE_URL}/kolte-patil-developers-pune-projects`,
  `${BASE_URL}/the-reserve-sinhgad-road-connectivity`,
  `${BASE_URL}/kolte-patil-the-reserve-nanded-city`,
  `${BASE_URL}/kolte-patil-the-reserve-vadgaon-khurd`,
  `${BASE_URL}/kolte-patil-the-reserve-payment-plan`,
  `${BASE_URL}/kolte-patil-the-reserve-sample-flat`,
  `${BASE_URL}/kolte-patil-the-reserve-investment`,
  `${BASE_URL}/kolte-patil-the-reserve-4-bhk-jodi`,
  `${BASE_URL}/kolte-patil-kharadi-new-launch`,
  `${BASE_URL}/kolte-patil-the-reserve-price`,
  `${BASE_URL}/kolte-patil-the-reserve-brochure`,
  `${BASE_URL}/kolte-patil-the-reserve-floor-plans`,
  `${BASE_URL}/kolte-patil-the-reserve-rera`,
  `${BASE_URL}/kolte-patil-the-reserve-towers`,
  `${BASE_URL}/kolte-patil-the-reserve-construction-status`,
  `${BASE_URL}/kolte-patil-the-reserve-possession-date`,
  `${BASE_URL}/kolte-patil-the-reserve-master-layout`,
  `${BASE_URL}/kolte-patil-the-reserve-amenities`,
  `${BASE_URL}/kolte-patil-the-reserve-location`,
  `${BASE_URL}/kolte-patil-the-reserve-specifications`,
  `${BASE_URL}/kolte-patil-the-reserve-contact`,
  `${BASE_URL}/blog`,
  `${BASE_URL}/insights`,
  `${BASE_URL}/compare/the-reserve-sinhgad-road-vs-kothrud-erandwane-properties`,
  `${BASE_URL}/compare/the-reserve-vs-life-republic-hinjewadi-mahalunge`,
  `${BASE_URL}/compare/the-reserve-vs-pride-purple-park-titan-hinjewadi`,
  `${BASE_URL}/compare/the-reserve-vs-mahindra-happinest-tathawade`,
  `${BASE_URL}/compare/the-reserve-vs-nanded-city-pune`,
  `${BASE_URL}/compare/the-reserve-vs-majestique-manhattan-sinhgad-road`,
  `${BASE_URL}/compare/the-reserve-vs-venkatesh-skydale-sinhgad-road`,
  `${BASE_URL}/compare/the-reserve-vs-pune-real-estate-micro-markets-comparison`,
  `${BASE_URL}/guides/pune-real-estate-master-investment-guide-2026`,
  `${BASE_URL}/guides/kothrud-erandwane-homebuyers-upgrade-guide-sinhgad-road`,
  `${BASE_URL}/guides/warje-karve-nagar-to-sinhgad-road-luxury-homes`,
  `${BASE_URL}/guides/pune-real-estate-market-micro-markets-ranking-2026`,
  `${BASE_URL}/guides/nri-homebuyer-guide-pune-real-estate-dubai-usa-singapore`,
  `${BASE_URL}/the-residences/2-bhk-pune`,
  `${BASE_URL}/the-residences/3-bhk-pune`,
  `${BASE_URL}/the-residences/4-bhk-pune`,
  `${BASE_URL}/the-residences/5-bhk-pune`,
  `${BASE_URL}/the-residences/sky-duplex-pune`,
  `${BASE_URL}/the-residences/duplex-sky-villas-pune`,
  `${BASE_URL}/the-residences/vastu-compliant-homes`,
  `${BASE_URL}/location/sinhgad-road`,
  `${BASE_URL}/location/vadgaon-khurd`,
  `${BASE_URL}/location/warje`,
  `${BASE_URL}/location/kothrud`,
  `${BASE_URL}/location/erandwane`,
  `${BASE_URL}/location/sahakar-nagar`,
  `${BASE_URL}/location/mukund-nagar`,
  `${BASE_URL}/location/koregaon-park`,
  `${BASE_URL}/location/magarpatta-city`,
  `${BASE_URL}/location/nanded-fata`,
  `${BASE_URL}/location/mahalunge`,
  `${BASE_URL}/location/hinjewadi`,
  `${BASE_URL}/location/baner`,
  `${BASE_URL}/location/pashan`,
  `${BASE_URL}/location/sus`,
  `${BASE_URL}/location/ravet`,
  `${BASE_URL}/location/swargate`,
  `${BASE_URL}/investment/nri-homes-dubai-gulf-usa`,
];

function pingUrl(url) {
  return new Promise((resolve) => {
    const req = https.get(url, { agent: false, timeout: 8000 }, (res) => {
      res.resume();
      resolve({ url, status: res.statusCode });
    });
    req.on('timeout', () => req.destroy(new Error('Request timeout')));
    req.on('error', (err) => {
      resolve({ url, error: err.message });
    });
  });
}

function submitIndexNow(host, key, urlList) {
  return new Promise((resolve) => {
    const payload = JSON.stringify({
      host,
      key,
      keyLocation: `https://${host}/${key}.txt`,
      urlList,
    });

    const options = {
      hostname: 'api.indexnow.org',
      port: 443,
      path: '/indexnow',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ service: 'IndexNow', status: res.statusCode, body: data });
      });
    });

    req.on('error', (err) => {
      resolve({ service: 'IndexNow', error: err.message });
    });

    req.write(payload);
    req.end();
  });
}

async function main() {
  console.log(`[SEO Engine] Initializing automated indexing dispatch for ${DOMAIN}...`);
  console.log(`[SEO Engine] Target Sitemap: ${SITEMAP_URL}`);
  console.log(`[SEO Engine] Submitting ${HIGH_PRIORITY_URLS.length} high-priority canonical URLs...`);

  // 1. Verify Canonical Sitemap & Feeds are live (Google/Bing deprecated /ping?sitemap= endpoints)
  for (const endpoint of [`${BASE_URL}/sitemap.xml`, `${BASE_URL}/rss.xml`, `${BASE_URL}/feed.xml`, `${BASE_URL}/robots.txt`]) {
    const check = await pingUrl(endpoint);
    console.log(`[Feed/Sitemap Health] ${endpoint} -> ${check.status || check.error}`);
  }

  // 2. Google WebSub (PubSubHubbub) Feed Ping for Google FeedFetcher / Discover
  for (const feedUrl of [`${BASE_URL}/rss.xml`, `${BASE_URL}/feed.xml`]) {
    try {
      const wsRes = await fetch('https://pubsubhubbub.appspot.com/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ 'hub.mode': 'publish', 'hub.url': feedUrl }).toString(),
      });
      console.log(`[Google WebSub] ${feedUrl} -> ${wsRes.status}`);
    } catch (err) {
      console.warn('[Google WebSub] Skipped:', err.message);
    }
  }

  // 3. IndexNow Batch Submission (Bing, Yahoo, Yandex, Naver, Seznam)
  const indexNowResult = await submitIndexNow(DOMAIN, INDEXNOW_KEY, HIGH_PRIORITY_URLS);
  console.log(`[IndexNow] Status: ${indexNowResult.status || indexNowResult.error}`);

  // 3. Optional Google Search Console API Sitemap Resubmission (when GSC_CLIENT_EMAIL + GSC_PRIVATE_KEY are set)
  if (process.env.GSC_CLIENT_EMAIL && process.env.GSC_PRIVATE_KEY) {
    try {
      const b64 = (s) => Buffer.from(s).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
      const now = Math.floor(Date.now() / 1000);
      const header = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
      const claim = b64(JSON.stringify({
        iss: process.env.GSC_CLIENT_EMAIL,
        scope: 'https://www.googleapis.com/auth/webmasters',
        aud: 'https://oauth2.googleapis.com/token',
        exp: now + 3600,
        iat: now,
      }));
      const signer = crypto.createSign('RSA-SHA256');
      signer.update(`${header}.${claim}`);
      const sig = signer.sign(process.env.GSC_PRIVATE_KEY.replace(/\\n/g, '\n'), 'base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
      const tokRes = await fetch('https://oauth2.googleapis.com/token', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${header}.${claim}.${sig}` }).toString(),
      });
      const { access_token: token } = await tokRes.json();
      if (token) {
        const encSite = encodeURIComponent(`sc-domain:${DOMAIN}`);
        for (const sm of [
          SITEMAP_URL,
          `${BASE_URL}/sitemap-core.xml`,
          `${BASE_URL}/sitemap-localities.xml`,
          `${BASE_URL}/sitemap-editorial.xml`,
          `${BASE_URL}/sitemap-news.xml`,
          `${BASE_URL}/rss.xml`,
        ]) {
          const putRes = await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encSite}/sitemaps/${encodeURIComponent(sm)}`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}` },
          });
          console.log(`[GSC Sitemap Sync] ${sm} -> ${putRes.status}`);
        }
      }
    } catch (err) {
      console.warn('[GSC Sitemap Sync] Skipped:', err.message);
    }
  }

  console.log('[SEO Engine] Automated search engine dispatch cycle completed successfully.');
}

main().catch(console.error);
