/**
 * Build-time SEO audit for prerendered static output in dist/.
 * Fails build (exit 1) if any sitemap URL:
 *   - lacks a prerendered HTML file
 *   - has canonical != sitemap URL
 *   - has <h1> count != 1
 *   - lacks a non-empty <title> or <meta name="description">
 *   - (non-home) reuses homepage <title> or canonical URL
 *   - lacks JSON-LD schema or contains forbidden rating schema fields
 *   - leaves static hero fallback marker behind
 */
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found.');
  process.exit(1);
}

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#x27;/g, "'");
}

function stripTags(str) {
  return decodeHtml(str.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
}

function extractOne(html, regex) {
  const m = html.match(regex);
  return m ? decodeHtml(m[1].trim()) : '';
}

function fileForUrl(loc) {
  const parsed = new URL(loc);
  const p = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : '/';
  if (!p || p === '/') {
    return { routePath: '/', filePath: path.join(distDir, 'index.html') };
  }
  return { routePath: p, filePath: path.join(distDir, `${p.replace(/^\/+/, '')}.html`) };
}

function normalizeUrlForCompare(url) {
  try {
    const u = new URL(url.trim());
    const p = u.pathname.length > 1 ? u.pathname.replace(/\/+$/, '') : '';
    return `${u.origin}${p}`;
  } catch {
    return url.trim();
  }
}

const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());

const homeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const homeTitle = extractOne(homeHtml, /<title>([\s\S]*?)<\/title>/i);
const homeCanonical = normalizeUrlForCompare(extractOne(homeHtml, /<link\s+rel="canonical"\s+href="([^"]*)"/i));

let passed = 0;
const failures = [];
const spotChecks = new Map();
const SPOT_PATHS = new Set(['/', '/plumber-atlanta-open-now', '/blog/georgia-plumbing-permits-when-required']);

for (const loc of sitemapUrls) {
  const { routePath, filePath } = fileForUrl(loc);
  const errors = [];

  if (!fs.existsSync(filePath)) {
    failures.push({ routePath, errors: [`Missing prerendered file: ${path.relative(process.cwd(), filePath)}`] });
    continue;
  }

  const html = fs.readFileSync(filePath, 'utf8');
  const title = extractOne(html, /<title>([\s\S]*?)<\/title>/i);
  const desc = extractOne(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const canonical = extractOne(html, /<link\s+rel="canonical"\s+href="([^"]*)"/i);
  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));
  const hasJsonLd = /<script[^>]*type="application\/ld\+json"[^>]*>/i.test(html);
  const schemaBlocks = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]).join('\n');

  if (!title) errors.push('Missing <title>');
  if (!desc) errors.push('Missing <meta name="description">');
  if (!canonical) {
    errors.push('Missing canonical link');
  } else if (normalizeUrlForCompare(canonical) !== normalizeUrlForCompare(loc)) {
    errors.push(`Canonical mismatch: got "${canonical}", expected "${loc}"`);
  }
  if (h1Matches.length !== 1 || !h1Matches[0]) {
    errors.push(`Expected exactly 1 non-empty <h1>, got ${h1Matches.length}`);
  }
  if (routePath !== '/') {
    if (title === homeTitle) errors.push('Non-home page reuses homepage <title>');
    if (canonical && normalizeUrlForCompare(canonical) === homeCanonical) {
      errors.push('Non-home page reuses homepage canonical URL');
    }
  }
  if (!hasJsonLd) errors.push('Missing JSON-LD structured data');
  if (/itemReviewed|AggregateRating|ratingValue|parent_node|reviewCount/i.test(schemaBlocks)) {
    errors.push('Forbidden rating schema field detected');
  }
  if (html.includes('STATIC_HERO_FALLBACK')) errors.push('Leftover STATIC_HERO_FALLBACK marker');

  if (SPOT_PATHS.has(routePath)) {
    spotChecks.set(routePath, { title, canonical, h1: h1Matches[0] || '' });
  }

  if (errors.length > 0) {
    failures.push({ routePath, errors });
  } else {
    passed += 1;
  }
}

// Verify dist/404.html exists and has 1 H1
const notFoundPath = path.join(distDir, '404.html');
let notFoundOk = true;
if (!fs.existsSync(notFoundPath)) {
  failures.push({ routePath: '/404.html', errors: ['Missing dist/404.html'] });
  notFoundOk = false;
} else {
  const nfHtml = fs.readFileSync(notFoundPath, 'utf8');
  const nfH1 = [...nfHtml.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (nfH1.length !== 1) {
    failures.push({ routePath: '/404.html', errors: [`Expected 1 <h1> in dist/404.html, got ${nfH1.length}`] });
    notFoundOk = false;
  }
}

console.log('=== PRERENDER AUDIT SUMMARY ===');
console.log(`Total sitemap URLs: ${sitemapUrls.length}`);
console.log(`Files checked (sitemap): ${sitemapUrls.length} | Passed: ${passed} | Failed: ${failures.length - (notFoundOk ? 0 : 1)}`);
console.log(`404.html check: ${notFoundOk ? 'PASS' : 'FAIL'}`);

for (const p of ['/', '/plumber-atlanta-open-now', '/blog/georgia-plumbing-permits-when-required']) {
  const sc = spotChecks.get(p);
  console.log(`\nSpot check ${p}:`);
  if (!sc) {
    console.log('  MISSING');
  } else {
    console.log(`  title: ${sc.title}`);
    console.log(`  canonical: ${sc.canonical}`);
    console.log(`  h1: ${sc.h1}`);
  }
}

if (failures.length > 0) {
  console.error('\n=== FAILURES ===');
  for (const f of failures.slice(0, 25)) {
    console.error(`  ${f.routePath}: ${f.errors.join('; ')}`);
  }
  if (failures.length > 25) console.error(`  ...and ${failures.length - 25} more`);
  process.exit(1);
}

console.log('\nPRERENDER AUDIT PASSED');
