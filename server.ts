import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { SERVICES_DATA } from './src/data/servicesData';
import { NEIGHBORHOODS_DATA } from './src/data/neighborhoodsData';
import { getPublishedBlogPosts, getBlogPostBySlug, getCurrentDateString } from './src/data/blogData';

interface PageSEO {
  title: string;
  description: string;
  canonicalUrl: string;
  noIndex?: boolean;
}

const BASE_URL = 'https://atlantaplumbings.com';

function getRouteMetadata(pathname: string): PageSEO {
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;

  if (cleanPath === '' || cleanPath === '/') {
    return {
      title: 'Atlanta Plumbing | 24/7 Emergency Local Plumber Atlanta GA',
      description: "Atlanta Plumbing is Metro Atlanta's top-rated 24/7 emergency local plumbing company. Water heater repair, drain cleaning, sewer line replacement & leak detection. Call (877) 549-0728.",
      canonicalUrl: BASE_URL
    };
  }

  if (cleanPath === '/services') {
    return {
      title: 'All Plumbing Services Atlanta GA | Atlanta Plumbing',
      description: 'Explore all 18 professional plumbing services offered by Atlanta Plumbing. Emergency plumbing, drain cleaning, water heater repair, trenchless sewer replacement & repiping. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/services`
    };
  }

  if (cleanPath === '/service-area') {
    return {
      title: 'Plumbing Service Areas Metro Atlanta | Atlanta Plumbing',
      description: 'Atlanta Plumbing provides 24/7 emergency plumbing services across 20+ Metro Atlanta neighborhoods including Buckhead, Midtown, Decatur, Sandy Springs, and Alpharetta. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/service-area`
    };
  }

  if (cleanPath === '/quote') {
    return {
      title: 'Get a Free Plumbing Quote | Atlanta Plumbing',
      description: 'Request a 100% free, no-obligation upfront quote for local plumbing services across Metro Atlanta. Fast 30-minute emergency response. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/quote`
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About Atlanta Plumbing | Licensed Metro Atlanta Plumbers',
      description: 'Learn about Atlanta Plumbing. 20+ years of trusted residential and commercial plumbing services across Fulton, DeKalb, and Cobb counties. Licensed & insured master plumbers.',
      canonicalUrl: `${BASE_URL}/about`
    };
  }

  if (cleanPath === '/blog') {
    return {
      title: 'Atlanta Plumbing Blog & Weekly Guides | 2026 Costs & Tips',
      description: 'Expert Atlanta plumbing guides, 2026 local cost breakdowns, drain care, water heater troubleshooting, and preventative maintenance tips updated weekly.',
      canonicalUrl: `${BASE_URL}/blog`
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact Atlanta Plumbing | 24/7 Emergency Dispatch',
      description: 'Contact Atlanta Plumbing 24/7 for emergency plumbing repairs, drain cleaning, and estimates across Metro Atlanta. Call (877) 549-0728 or submit an online request.',
      canonicalUrl: `${BASE_URL}/contact`
    };
  }

  if (cleanPath === '/privacy') {
    return {
      title: 'Privacy Policy & Network Disclosure | Atlanta Plumbing',
      description: 'Privacy Policy and Licensed Plumber Network Disclosure for Atlanta Plumbing (atlantaplumbings.com). We are a network of licensed plumbers nationwide connecting property owners with top local plumbing contractors.',
      canonicalUrl: `${BASE_URL}/privacy`
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms of Service & Network Agreement | Atlanta Plumbing',
      description: 'Terms of Service for Atlanta Plumbing (atlantaplumbings.com). We are a network of licensed plumbers nationwide connecting users with independent licensed local plumbing contractors.',
      canonicalUrl: `${BASE_URL}/terms`
    };
  }

  // Dynamic Service Detail Pages
  if (cleanPath.startsWith('/service/')) {
    const slug = cleanPath.replace('/service/', '');
    const service = SERVICES_DATA.find((s) => s.slug === slug);
    if (service) {
      return {
        title: service.metaTitle,
        description: service.metaDescription,
        canonicalUrl: `${BASE_URL}/service/${service.slug}`
      };
    }
  }

  // Dynamic Location Detail Pages
  if (cleanPath.startsWith('/locations/')) {
    const slug = cleanPath.replace('/locations/', '');
    const neighborhood = NEIGHBORHOODS_DATA.find((n) => n.slug === slug);
    if (neighborhood) {
      return {
        title: neighborhood.metaTitle,
        description: neighborhood.metaDescription,
        canonicalUrl: `${BASE_URL}/locations/${neighborhood.slug}`
      };
    }
  }

  // Dynamic Blog Detail Pages (Strictly checking published drip status)
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const currentDate = getCurrentDateString();
    const post = getBlogPostBySlug(slug, currentDate);
    if (post) {
      return {
        title: post.metaTitle || `${post.title} | Atlanta Plumbing`,
        description: post.metaDescription,
        canonicalUrl: `${BASE_URL}/blog/${post.slug}`
      };
    }
  }

  // Fallback 404
  return {
    title: '404 - Page Not Found | Atlanta Plumbing',
    description: 'The requested page could not be found on Atlanta Plumbing. Return to homepage or contact our 24/7 emergency dispatch line.',
    canonicalUrl: `${BASE_URL}/404`,
    noIndex: true
  };
}

function generateDynamicSitemap(): string {
  const currentDate = getCurrentDateString();
  const publishedPosts = getPublishedBlogPosts(currentDate);

  const staticUrls = [
    { loc: `${BASE_URL}`, priority: '1.0', changefreq: 'daily', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/services`, priority: '0.9', changefreq: 'weekly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/service-area`, priority: '0.9', changefreq: 'weekly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/blog`, priority: '0.9', changefreq: 'weekly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/quote`, priority: '0.85', changefreq: 'weekly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/about`, priority: '0.8', changefreq: 'monthly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/contact`, priority: '0.8', changefreq: 'monthly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/privacy`, priority: '0.5', changefreq: 'monthly', lastmod: '2026-08-16' },
    { loc: `${BASE_URL}/terms`, priority: '0.5', changefreq: 'monthly', lastmod: '2026-08-16' },
  ];

  const serviceUrls = SERVICES_DATA.map((srv) => ({
    loc: `${BASE_URL}/service/${srv.slug}`,
    priority: '0.85',
    changefreq: 'weekly',
    lastmod: '2026-08-16'
  }));

  const locationUrls = NEIGHBORHOODS_DATA.map((nh) => ({
    loc: `${BASE_URL}/locations/${nh.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: '2026-08-16'
  }));

  const blogUrls = publishedPosts.map((post) => ({
    loc: `${BASE_URL}/blog/${post.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: post.publishDate
  }));

  const allUrls = [...staticUrls, ...serviceUrls, ...locationUrls, ...blogUrls];

  return `<?xml version="1.0" encoding="UTF-8"?>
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
</urlset>`;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function injectPageMetadata(html: string, seo: PageSEO): string {
  let result = html;

  // Replace <title>
  result = result.replace(/<title>.*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);

  // Replace or add <meta name="description" ...>
  if (/<meta\s+name="description"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="description"\s+content=".*?"\s*\/?>/i, `<meta name="description" content="${escapeHtml(seo.description)}" />`);
  }

  // Replace or add <link rel="canonical" ...>
  if (/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<link\s+rel="canonical"\s+href=".*?"\s*\/?>/i, `<link rel="canonical" href="${seo.canonicalUrl}" />`);
  } else {
    result = result.replace('</head>', `    <link rel="canonical" href="${seo.canonicalUrl}" />\n  </head>`);
  }

  // Replace or add og:url
  if (/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:url"\s+content=".*?"\s*\/?>/i, `<meta property="og:url" content="${seo.canonicalUrl}" />`);
  }

  // Replace or add og:title
  if (/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(seo.title)}" />`);
  }

  // Replace or add og:description
  if (/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(seo.description)}" />`);
  }

  // Handle noIndex for 404s
  if (seo.noIndex) {
    if (/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i.test(result)) {
      result = result.replace(/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i, `<meta name="robots" content="noindex, nofollow" />`);
    }
    if (/<meta\s+name="googlebot"\s+content=".*?"\s*\/?>/i.test(result)) {
      result = result.replace(/<meta\s+name="googlebot"\s+content=".*?"\s*\/?>/i, `<meta name="googlebot" content="noindex, nofollow" />`);
    }
  }

  return result;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Trust reverse proxy headers (Cloud Run, Cloudflare, Nginx, AWS, Heroku)
  app.set('trust proxy', true);

  // 1. Force HTTPS & Non-WWW Canonical Host Redirection Middleware
  app.use((req, res, next) => {
    const forwardedProto = req.headers['x-forwarded-proto'];
    const host = (req.headers.host || '').toLowerCase();

    const isWww = host.startsWith('www.');
    const isHttp = forwardedProto === 'http';

    if (isHttp || isWww) {
      const cleanHost = isWww ? host.replace(/^www\./, '') : (host || 'atlantaplumbings.com');
      return res.redirect(301, `https://${cleanHost}${req.originalUrl}`);
    }
    next();
  });

  // 2. Canonical URL Normalization & Duplicate Path Redirection Middleware
  app.use((req, res, next) => {
    // Ignore API endpoints, assets with file extensions
    if (req.path.startsWith('/api') || (req.path.includes('.') && !req.path.endsWith('.html'))) {
      return next();
    }

    const pathWithoutQuery = req.path;
    const query = req.originalUrl.includes('?') ? req.originalUrl.substring(req.originalUrl.indexOf('?')) : '';

    // Handle known duplicate / alternate route aliases
    if (pathWithoutQuery === '/free-quote') {
      return res.redirect(301, `/quote${query}`);
    }

    if (pathWithoutQuery === '/locations' || pathWithoutQuery === '/locations/') {
      return res.redirect(301, `/service-area${query}`);
    }

    if (pathWithoutQuery === '/services/') {
      return res.redirect(301, `/services${query}`);
    }

    if (pathWithoutQuery === '/service' || pathWithoutQuery === '/service/') {
      return res.redirect(301, `/services${query}`);
    }

    if (pathWithoutQuery.startsWith('/location/')) {
      const slug = pathWithoutQuery.replace(/^\/location\//, '').replace(/\/$/, '');
      return res.redirect(301, `/locations/${slug}${query}`);
    }

    if (pathWithoutQuery.startsWith('/services/') && pathWithoutQuery.length > 10) {
      const slug = pathWithoutQuery.replace(/^\/services\//, '').replace(/\/$/, '');
      return res.redirect(301, `/service/${slug}${query}`);
    }

    // Trailing slash redirect for any non-root path
    if (pathWithoutQuery.length > 1 && pathWithoutQuery.endsWith('/')) {
      const cleanPath = pathWithoutQuery.slice(0, -1);
      return res.redirect(301, `${cleanPath}${query}`);
    }

    // Lowercase path redirect if uppercase characters exist in the path
    if (/[A-Z]/.test(pathWithoutQuery)) {
      const lowerPath = pathWithoutQuery.toLowerCase();
      return res.redirect(301, `${lowerPath}${query}`);
    }

    next();
  });

  // Express global header middleware to ensure Googlebot and crawlers are allowed
  app.use((_req, res, next) => {
    res.setHeader('X-Robots-Tag', 'index, follow, all');
    next();
  });

  // Serve sitemap.xml dynamically with exact valid published URLs
  app.get('/sitemap.xml', (_req, res) => {
    try {
      const xml = generateDynamicSitemap();
      res.header('Content-Type', 'application/xml; charset=utf-8');
      return res.status(200).send(xml);
    } catch {
      const sitemapPath = path.join(process.cwd(), 'public', 'sitemap.xml');
      if (fs.existsSync(sitemapPath)) {
        res.header('Content-Type', 'application/xml; charset=utf-8');
        return res.sendFile(sitemapPath);
      }
      return res.status(500).send('Error generating sitemap');
    }
  });

  app.get('/robots.txt', (_req, res) => {
    const robotsPath = path.join(process.cwd(), 'public', 'robots.txt');
    if (fs.existsSync(robotsPath)) {
      res.header('Content-Type', 'text/plain; charset=utf-8');
      return res.sendFile(robotsPath);
    }
    return res.status(404).send('Robots.txt not found');
  });

  // Serve static files from public directory
  const publicPath = path.join(process.cwd(), 'public');
  app.use(express.static(publicPath));

  // Health check endpoint
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  // Vite middleware for development vs production static serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    // SPA fallback: serve transformed index.html with dynamically injected canonical & meta tags
    app.get('*', async (req, res, next) => {
      // Don't intercept API endpoints or static assets with file extensions
      if (req.originalUrl.startsWith('/api') || (req.originalUrl.includes('.') && !req.originalUrl.endsWith('.html'))) {
        return next();
      }
      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);

        const seo = getRouteMetadata(req.path);
        const renderedHtml = injectPageMetadata(template, seo);

        const statusCode = seo.noIndex ? 404 : 200;
        res.status(statusCode).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(renderedHtml);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));

    app.get('*', (req, res, next) => {
      if (req.originalUrl.startsWith('/api') || (req.originalUrl.includes('.') && !req.originalUrl.endsWith('.html'))) {
        return next();
      }

      try {
        const indexPath = path.join(distPath, 'index.html');
        if (fs.existsSync(indexPath)) {
          const template = fs.readFileSync(indexPath, 'utf-8');
          const seo = getRouteMetadata(req.path);
          const renderedHtml = injectPageMetadata(template, seo);

          const statusCode = seo.noIndex ? 404 : 200;
          return res.status(statusCode).set({ 'Content-Type': 'text/html; charset=utf-8' }).send(renderedHtml);
        }
        res.sendFile(path.join(distPath, 'index.html'));
      } catch {
        res.sendFile(path.join(distPath, 'index.html'));
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
