import fs from 'fs';
import path from 'path';
import { getPublishedBlogPosts, getCurrentDateString } from '../src/data/blogData.js';
import { SERVICES_DATA } from '../src/data/servicesData.js';
import { NEIGHBORHOODS_DATA } from '../src/data/neighborhoodsData.js';

const BASE_URL = 'https://atlantaplumbings.com';
const currentDate = getCurrentDateString();
const publishedPosts = getPublishedBlogPosts(currentDate);

const staticUrls = [
  { loc: BASE_URL, priority: '1.0', changefreq: 'daily', lastmod: currentDate },
  { loc: `${BASE_URL}/services`, priority: '0.9', changefreq: 'weekly', lastmod: currentDate },
  { loc: `${BASE_URL}/service-area`, priority: '0.9', changefreq: 'weekly', lastmod: currentDate },
  { loc: `${BASE_URL}/blog`, priority: '0.9', changefreq: 'daily', lastmod: currentDate },
  { loc: `${BASE_URL}/quote`, priority: '0.85', changefreq: 'weekly', lastmod: currentDate },
  { loc: `${BASE_URL}/diagnostics`, priority: '0.85', changefreq: 'weekly', lastmod: currentDate },
  { loc: `${BASE_URL}/about`, priority: '0.8', changefreq: 'monthly', lastmod: currentDate },
  { loc: `${BASE_URL}/contact`, priority: '0.8', changefreq: 'monthly', lastmod: currentDate },
  { loc: `${BASE_URL}/editorial-standards`, priority: '0.7', changefreq: 'monthly', lastmod: currentDate },
  { loc: `${BASE_URL}/privacy`, priority: '0.5', changefreq: 'monthly', lastmod: currentDate },
  { loc: `${BASE_URL}/terms`, priority: '0.5', changefreq: 'monthly', lastmod: currentDate },
];

const serviceUrls = SERVICES_DATA.map((srv) => ({
  loc: `${BASE_URL}/service/${srv.slug}`,
  priority: '0.85',
  changefreq: 'weekly',
  lastmod: currentDate
}));

const locationUrls = NEIGHBORHOODS_DATA.map((nh) => ({
  loc: `${BASE_URL}/locations/${nh.slug}`,
  priority: '0.8',
  changefreq: 'weekly',
  lastmod: currentDate
}));

const blogUrls = publishedPosts.map((post) => ({
  loc: `${BASE_URL}/blog/${post.slug}`,
  priority: '0.8',
  changefreq: 'weekly',
  lastmod: post.publishDate
}));

const allUrls = [...staticUrls, ...serviceUrls, ...locationUrls, ...blogUrls];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, xml, 'utf-8');
console.log(`Successfully generated static sitemap with ${allUrls.length} URLs (including ${blogUrls.length} blog posts) to ${outputPath}`);
