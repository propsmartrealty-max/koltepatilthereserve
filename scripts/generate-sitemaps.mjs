#!/usr/bin/env node

/**
 * Google Advanced Sitemap Index & Segmented Sitemaps Generator
 * Generates:
 * - public/sitemap.xml (Master <sitemapindex>)
 * - public/sitemap-core.xml (Money pages, Vyana Phase I, Kharadi Launch, Tools + Rich Image Metadata)
 * - public/sitemap-localities.xml (12 Core Sinhgad Road localities, 8 configurations, 5 investment intents)
 * - public/sitemap-editorial.xml (31 Guides, Insights & Comparisons)
 * - public/sitemap-news.xml (Google News Sitemap for recent editorial dispatches)
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const BASE_URL = 'https://koltepatil.digital';
const NOW_ISO = new Date().toISOString();

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getImagesForRoute(route) {
  if (route.includes('floor-plan') || route.includes('residence') || route.includes('bhk')) {
    return [
      { loc: `${BASE_URL}/images/floor-plans/vyana-2bhk-floorplan.png`, title: 'Vyana 2 BHK 791 Sq.Ft. Floor Plan' },
      { loc: `${BASE_URL}/images/floor-plans/vyana-3bhk-floorplan.png`, title: 'Vyana 3 BHK 1,016 Sq.Ft. Floor Plan' },
      { loc: `${BASE_URL}/images/gallery/vyana-towers.jpg`, title: 'The Reserve by Kolte-Patil Vyana Towers' },
    ];
  }
  if (route.includes('amenities') || route.includes('club')) {
    return [
      { loc: `${BASE_URL}/images/gallery/resort-swimming-pool.jpg`, title: '84x27 Ft. Resort Swimming Pool at The Reserve' },
      { loc: `${BASE_URL}/images/gallery/clubhouse-lounge.jpg`, title: '19,750 Sq.Ft. Clubhouse Lounge' },
      { loc: `${BASE_URL}/images/gallery/sports-turf.jpg`, title: 'Pickleball & Sports Arena' },
    ];
  }
  if (route.includes('master-layout') || route.includes('master-plan')) {
    return [
      { loc: `${BASE_URL}/images/overview/21-acres-masterplan.jpg`, title: '21.03-Acre Riverside Master Plan Layout' },
      { loc: `${BASE_URL}/images/gallery/central-boulevard.jpg`, title: 'Central Landscaped Boulevard' },
    ];
  }
  if (route.includes('location') || route.includes('connectivity') || route.includes('vadgaon') || route.includes('nanded')) {
    return [
      { loc: `${BASE_URL}/images/overview/location-map.jpg`, title: 'Sinhgad Road & Vadgaon Khurd Location Map' },
      { loc: `${BASE_URL}/images/gallery/river-hills.jpg`, title: 'Mutha Riverfront & NDA Hill Views' },
    ];
  }
  if (route.includes('kharadi')) {
    return [
      { loc: `${BASE_URL}/images/gallery/architectural-grandeur.jpg`, title: 'Kolte Patil Kharadi New Launch East Pune' },
    ];
  }
  if (route.includes('rera')) {
    return [
      { loc: `${BASE_URL}/images/qr/maharera-qr.png`, title: 'MahaRERA PM1261012600748 Verification QR' },
      { loc: `${BASE_URL}/images/gallery/vyana-towers.jpg`, title: 'Vyana Phase I Towers T5 T6 T7' },
    ];
  }
  return [
    { loc: `${BASE_URL}/images/gallery/vyana-towers.jpg`, title: 'The Reserve by Kolte-Patil Sinhgad Road Pune' },
    { loc: `${BASE_URL}/images/overview/21-acres-masterplan.jpg`, title: '21.03-Acre Master Layout' },
  ];
}

function renderUrlSet(entries) {
  const items = entries
    .map((e) => {
      const imgs = (e.images || [])
        .map(
          (img) => `
    <image:image>
      <image:loc>${esc(img.loc)}</image:loc>
      <image:title>${esc(img.title)}</image:title>
      <image:geo_location>Pune, Maharashtra, India</image:geo_location>
    </image:image>`
        )
        .join('');
      return `  <url>
    <loc>${esc(e.url)}</loc>
    <lastmod>${esc(e.lastmod || NOW_ISO)}</lastmod>
    <changefreq>${e.changefreq || 'weekly'}</changefreq>
    <priority>${e.priority}</priority>${imgs}
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${items}
</urlset>
`;
}

function getMdxEntries() {
  const dirs = [
    { dir: 'src/content/guides', prefix: 'guides', priority: '0.9' },
    { dir: 'src/content/insights', prefix: 'insights', priority: '0.85' },
    { dir: 'src/content/compare', prefix: 'compare', priority: '0.85' },
  ];
  const entries = [];
  for (const { dir, prefix, priority } of dirs) {
    const fullDir = path.join(process.cwd(), dir);
    if (!fs.existsSync(fullDir)) continue;
    for (const file of fs.readdirSync(fullDir).filter((f) => f.endsWith('.mdx'))) {
      const raw = fs.readFileSync(path.join(fullDir, file), 'utf8');
      const { data } = matter(raw);
      const slug = file.replace(/\.mdx$/, '');
      const pubDate = data.date ? new Date(data.date).toISOString() : NOW_ISO;
      entries.push({
        url: `${BASE_URL}/${prefix}/${slug}`,
        title: data.title || slug,
        lastmod: pubDate,
        changefreq: 'weekly',
        priority,
        images: getImagesForRoute(slug),
      });
    }
  }
  return entries.sort((a, b) => b.lastmod.localeCompare(a.lastmod));
}

function renderNewsSitemap(editorialEntries) {
  const latest = editorialEntries.slice(0, 15);
  const items = latest
    .map(
      (e) => `  <url>
    <loc>${esc(e.url)}</loc>
    <news:news>
      <news:publication>
        <news:name>The Reserve by Kolte-Patil Research Desk</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${esc(e.lastmod)}</news:publication_date>
      <news:title>${esc(e.title)}</news:title>
    </news:news>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${items}
</urlset>
`;
}

const coreRoutes = [
  ['/', '1.0', 'daily'],
  ['/vyana', '0.99', 'daily'],
  ['/kolte-patil-vyana-the-reserve', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-sinhgad-road', '0.99', 'daily'],
  ['/kolte-patil-the-reserve-2-bhk', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-3-bhk', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-review', '0.95', 'weekly'],
  ['/kolte-patil-developers-pune-projects', '0.95', 'weekly'],
  ['/the-reserve-sinhgad-road-connectivity', '0.96', 'weekly'],
  ['/kolte-patil-the-reserve-nanded-city', '0.96', 'weekly'],
  ['/kolte-patil-the-reserve-vadgaon-khurd', '0.96', 'weekly'],
  ['/kolte-patil-the-reserve-payment-plan', '0.96', 'weekly'],
  ['/kolte-patil-the-reserve-sample-flat', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-investment', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-4-bhk-jodi', '0.95', 'weekly'],
  ['/kolte-patil-kharadi-new-launch', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-price', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-brochure', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-floor-plans', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-rera', '0.98', 'daily'],
  ['/kolte-patil-the-reserve-master-layout', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-amenities', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-location', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-towers', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-construction-status', '0.95', 'daily'],
  ['/kolte-patil-the-reserve-possession-date', '0.95', 'weekly'],
  ['/kolte-patil-the-reserve-specifications', '0.92', 'weekly'],
  ['/kolte-patil-the-reserve-contact', '0.92', 'daily'],
  ['/overview', '0.95', 'daily'],
  ['/the-residences', '0.95', 'daily'],
  ['/investment', '0.90', 'weekly'],
  ['/residences', '0.85', 'weekly'],
  ['/the-club', '0.85', 'weekly'],
  ['/the-vision', '0.85', 'weekly'],
  ['/developer', '0.85', 'weekly'],
  ['/gallery', '0.85', 'weekly'],
  ['/virtual-tour', '0.85', 'weekly'],
  ['/updates', '0.85', 'weekly'],
  ['/faq', '0.85', 'weekly'],
  ['/insights', '0.90', 'daily'],
  ['/blog', '0.92', 'daily'],
  ['/tools/emi-calculator', '0.90', 'weekly'],
  ['/tools/stamp-duty-calculator', '0.90', 'weekly'],
  ['/privacy', '0.50', 'monthly'],
  ['/terms', '0.50', 'monthly'],
].map(([route, priority, changefreq]) => ({
  url: route === '/' ? `${BASE_URL}/` : `${BASE_URL}${route}`,
  priority,
  changefreq,
  images: getImagesForRoute(route),
}));

const localitySlugs = [
  'sinhgad-road', 'vadgaon-khurd', 'nanded-city', 'nanded-fata',
  'nanded-phata', 'dhayari', 'dhayari-phata', 'vadgaon-budruk',
  'anand-nagar', 'khadakwasla', 'warje', 'kothrud',
];
const configSlugs = [
  '2-bhk-pune', '2-5-bhk-pune', '3-bhk-pune',
  '2-bhk-791-sqft-sinhgad-road', '3-bhk-1016-sqft-sinhgad-road',
  'riverside-apartments-pune', 'vastu-compliant-homes', 'luxury-apartments-pune',
];
const investmentSlugs = [
  'roi-apartments-pune', 'nri-investment-pune', 'nri-homes-dubai-gulf-usa',
  'sinhgad-road-capital-appreciation', 'pune-ring-road-growth',
];

const localityEntries = [
  ...localitySlugs.map((s) => ({ url: `${BASE_URL}/location/${s}`, priority: '0.85', changefreq: 'weekly', images: getImagesForRoute('location') })),
  ...configSlugs.map((s) => ({ url: `${BASE_URL}/the-residences/${s}`, priority: '0.90', changefreq: 'weekly', images: getImagesForRoute('residence') })),
  ...investmentSlugs.map((s) => ({ url: `${BASE_URL}/investment/${s}`, priority: '0.85', changefreq: 'weekly', images: getImagesForRoute('investment') })),
];

const editorialEntries = getMdxEntries();

fs.writeFileSync('public/sitemap-core.xml', renderUrlSet(coreRoutes));
fs.writeFileSync('public/sitemap-localities.xml', renderUrlSet(localityEntries));
fs.writeFileSync('public/sitemap-editorial.xml', renderUrlSet(editorialEntries));
fs.writeFileSync('public/sitemap-news.xml', renderNewsSitemap(editorialEntries));

const indexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${BASE_URL}/sitemap-core.xml</loc>
    <lastmod>${NOW_ISO}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-localities.xml</loc>
    <lastmod>${NOW_ISO}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-editorial.xml</loc>
    <lastmod>${NOW_ISO}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${BASE_URL}/sitemap-news.xml</loc>
    <lastmod>${NOW_ISO}</lastmod>
  </sitemap>
</sitemapindex>
`;
fs.writeFileSync('public/sitemap.xml', indexXml);

console.log(
  `[Sitemap Generator] Generated Sitemap Index + 4 child sitemaps: core=${coreRoutes.length}, localities=${localityEntries.length}, editorial=${editorialEntries.length}, news=${Math.min(15, editorialEntries.length)}`
);
