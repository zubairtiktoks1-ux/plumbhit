/**
 * Build-time static prerenderer for Vercel static hosting.
 * Executed via tsx (native ESM) so ESM-only dependencies like react-markdown
 * render identically to runtime SSR. Reuses the exact SSR functions from server.ts
 * (resolveRouteSeoAndData, renderAppToString, injectPageMetadata) with zero duplicated SEO strings.
 *
 * Output layout (matches vercel.json cleanUrls: true, trailingSlash: false):
 *   /                    -> dist/index.html
 *   /<route>             -> dist/<route>.html
 *   unknown routes (404) -> dist/404.html
 *
 * Keeps dist/app.html intact as the clean empty-#root template for server.ts prod SSR.
 */
import fs from 'node:fs';
import path from 'node:path';

process.env.NO_SERVER_LISTEN = '1';

const distDir = path.resolve(process.cwd(), 'dist');
const appShellPath = path.join(distDir, 'app.html');
const sitemapPath = path.join(distDir, 'sitemap.xml');

if (!fs.existsSync(appShellPath)) {
  console.error('dist/app.html not found. Run scripts/generate-app-shell.mjs before prerendering.');
  process.exit(1);
}
if (!fs.existsSync(sitemapPath)) {
  console.error('dist/sitemap.xml not found.');
  process.exit(1);
}

const { resolveRouteSeoAndData, renderAppToString, injectPageMetadata } = await import('../server.ts');

const baseTemplate = fs.readFileSync(appShellPath, 'utf8');
const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');

const sitemapUrls = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
const sitemapPaths = sitemapUrls.map((loc) => {
  const parsed = new URL(loc);
  const p = parsed.pathname.length > 1 ? parsed.pathname.replace(/\/+$/, '') : '/';
  return p || '/';
});

// Explicit indexable static routes from src/App.tsx (ensures nothing indexable is missed even if absent from sitemap)
const APP_INDEXABLE_STATIC_ROUTES = [
  '/',
  '/services',
  '/service-area',
  '/blog',
  '/quote',
  '/diagnostics',
  '/plumber-atlanta-open-now',
  '/about',
  '/contact',
  '/editorial-standards',
  '/privacy',
  '/terms'
];

const routes = [...new Set([...sitemapPaths, ...APP_INDEXABLE_STATIC_ROUTES])];

function outputFileForRoute(routePath: string): string {
  if (routePath === '/') {
    return path.join(distDir, 'index.html');
  }
  const rel = routePath.replace(/^\/+/, '');
  return path.join(distDir, `${rel}.html`);
}

let generated = 0;
const failed: Array<{ routePath: string; reason: string }> = [];

for (const routePath of routes) {
  try {
    const { seo, ssrData } = resolveRouteSeoAndData(routePath, {});
    if (seo.noIndex) {
      failed.push({ routePath, reason: 'Resolved to 404/noIndex unexpectedly' });
      continue;
    }
    const appHtml = renderAppToString(routePath, '', ssrData);
    const html = injectPageMetadata(baseTemplate, seo, appHtml, ssrData);
    const outPath = outputFileForRoute(routePath);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf8');
    generated += 1;
  } catch (err) {
    failed.push({ routePath, reason: err instanceof Error ? err.message : String(err) });
  }
}

// Prerender dist/404.html for real HTTP 404 responses on Vercel static
try {
  const { seo, ssrData } = resolveRouteSeoAndData('/404', {});
  const appHtml = renderAppToString('/404', '', ssrData);
  const notFoundHtml = injectPageMetadata(baseTemplate, seo, appHtml, ssrData);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');
} catch (err) {
  failed.push({ routePath: '/404', reason: err instanceof Error ? err.message : String(err) });
}

console.log(`Prerendered ${generated} route files (+ dist/404.html) from ${sitemapUrls.length} sitemap URLs.`);
if (failed.length > 0) {
  console.error(`Failed to prerender ${failed.length} routes:`);
  for (const f of failed) console.error(`  - ${f.routePath}: ${f.reason}`);
  process.exit(1);
}
