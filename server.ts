import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { SERVICES_DATA } from './src/data/servicesData';
import { NEIGHBORHOODS_DATA } from './src/data/neighborhoodsData';
import { getPublishedBlogPosts, getBlogPostBySlug, getCurrentDateString } from './src/data/blogData';
import {
  generateLocalBusinessSchema,
  generateWebSiteSchema,
  generateAuthorSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateCollectionPageSchema,
  generateServiceSchema,
  generateServiceHowToSchema,
  generateLocationSchema,
  generateBlogCollectionSchema,
  generateArticleSchema,
  extractHowToFromMarkdown,
  generateWebPageSchema,
  generateWebApplicationSchema,
  generateContactPageSchema,
  generateAboutPageSchema
} from './src/utils/schemaGenerator';

interface PageSEO {
  title: string;
  description: string;
  canonicalUrl: string;
  noIndex?: boolean;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    author?: string;
  };
  schemas?: object[];
}

const BASE_URL = 'https://atlantaplumbings.com';

const HOME_FAQS = [
  {
    question: 'How fast can an emergency plumber arrive at my Atlanta home?',
    answer: 'Our average emergency dispatch time across Metro Atlanta is 25 to 35 minutes. We maintain strategically positioned mobile service units throughout Fulton, DeKalb, Cobb, and Gwinnett counties ready 24/7/365.'
  },
  {
    question: 'Do you charge extra for nights, weekends, or holidays in Atlanta?',
    answer: 'No! We believe in transparent, upfront flat-rate pricing. We never inflate dispatch fees for emergencies, Sunday calls, or late-night sewer backups.'
  },
  {
    question: 'Are your plumbers licensed and insured in Georgia?',
    answer: 'Yes. All technicians operate under Georgia Master Plumbing License #MP209418 led by Marcus Vance. We carry full $2,000,000 commercial liability insurance and worker\'s compensation for your complete peace of mind.'
  },
  {
    question: 'What areas of Metro Atlanta do you serve?',
    answer: 'We serve the entire City of Atlanta and surrounding communities across Fulton, DeKalb, Cobb, and Gwinnett counties, including Buckhead, Midtown, Decatur, Sandy Springs, Johns Creek, Alpharetta, Roswell, Marietta, Dunwoody, and Virginia-Highland.'
  }
];

const DIAGNOSTIC_FAQS = [
  {
    question: 'How accurate is this online plumbing diagnostic tool?',
    answer: 'Our diagnostic tool is calibrated based on historical dispatch records from over 12,000 service calls in Metro Atlanta. It identifies probable root causes, Georgia Plumbing Code mandates, and accurate local cost ranges. However, a licensed master plumber should always conduct on-site acoustic or video camera confirmation before invasive work.'
  },
  {
    question: 'What should I do first during an active plumbing emergency?',
    answer: 'Immediately locate and close your home\'s main water shutoff valve. If the leak is isolated to an appliance or toilet, use the local chrome angle-stop valve behind the fixture. Next, shut off power to your water heater at your electrical breaker box if water is leaking near heating elements.'
  },
  {
    question: 'Why is plumbing diagnosis in Atlanta different from other regions?',
    answer: 'Metro Atlanta features dense, iron-rich red clay soil that expands and contracts drastically during seasonal rainfall shifts, causing foundation shear and bellied sewer lines. Additionally, municipal supply pressure frequently exceeds 85–100 PSI, requiring calibrated Pressure Reducing Valves (PRVs) to protect appliances.'
  },
  {
    question: 'Is your in-person diagnostic inspection free?',
    answer: 'Yes! When you authorize any recommended repair or replacement, our standard diagnostic dispatch fee is 100% credited toward your total bill with zero hidden truck charges.'
  }
];

function getRouteMetadata(pathname: string): PageSEO {
  const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
  const currentDate = getCurrentDateString();
  const publishedPosts = getPublishedBlogPosts(currentDate);

  if (cleanPath === '' || cleanPath === '/') {
    return {
      title: '24 Hour Plumber Atlanta GA | 24/7 Emergency Plumbing',
      description: 'Need an emergency plumber in Atlanta GA? Atlanta Plumbing provides 24/7 dispatch, drain cleaning, water heaters & sewer repairs. Call (877) 549-0728.',
      canonicalUrl: BASE_URL,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing 24/7 Emergency Dispatch Truck and Master Plumber Team',
      schemas: [
        generateWebSiteSchema(),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateFAQSchema(HOME_FAQS),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/services') {
    return {
      title: 'Plumbing Services Atlanta GA | 18 Plumbing Solutions',
      description: 'Explore 18 professional plumbing services in Atlanta GA. Emergency plumbing, drain cleaning, water heaters & trenchless sewers. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/services`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing 18 Master Plumbing Solutions',
      schemas: [
        generateLocalBusinessSchema(),
        generateCollectionPageSchema(
          'Atlanta Plumbing Services Directory',
          'Complete directory of 18 professional residential and commercial plumbing services across Metro Atlanta.',
          `${BASE_URL}/services`,
          SERVICES_DATA.map((s) => ({
            name: s.title,
            url: `${BASE_URL}/service/${s.slug}`
          }))
        ),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Services', url: `${BASE_URL}/services` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/service-area') {
    return {
      title: 'Plumber Service Areas & Metro Atlanta Dispatch Hubs',
      description: 'Find licensed emergency plumbers in Metro Atlanta. 24/7 rapid 25-minute dispatch across Fulton, DeKalb, Cobb, and Gwinnett. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/service-area`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Metro Atlanta Plumbing Dispatch Hubs & Service Areas',
      schemas: [
        generateLocalBusinessSchema(),
        generateCollectionPageSchema(
          'Metro Atlanta Plumbing Service Areas & Coverage Hubs',
          'Complete directory of emergency plumbing dispatch hubs across 20+ Atlanta neighborhoods and counties.',
          `${BASE_URL}/service-area`,
          NEIGHBORHOODS_DATA.map((n) => ({
            name: `Plumber ${n.name}`,
            url: `${BASE_URL}/locations/${n.slug}`
          }))
        ),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Service Areas', url: `${BASE_URL}/service-area` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/quote') {
    return {
      title: 'Get a Free Plumbing Quote in Atlanta GA | Fast Quotes',
      description: 'Request a fast, 100% free upfront quote from licensed plumbers in Atlanta GA. Emergency repairs, drains, water heaters & sewers. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/quote`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Free Atlanta Plumbing Estimate & Upfront Flat-Rate Quote',
      schemas: [
        generateWebPageSchema(
          'Request a Free Atlanta Plumbing Estimate & Flat-Rate Quote',
          'Request a fast, 100% free plumbing quote from licensed local plumbers in Atlanta GA. Emergency repairs, drain cleaning, water heaters & sewer services.',
          `${BASE_URL}/quote`
        ),
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Get a Free Estimate', url: `${BASE_URL}/quote` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/about') {
    return {
      title: 'About Atlanta Plumbing | GA Master Plumber #MP209418',
      description: 'Meet Master Plumber Marcus Vance and the Atlanta Plumbing team. 22+ years of licensed plumbing service across Metro Atlanta. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/about`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Master Plumber Marcus Vance, Georgia License #MP209418',
      schemas: [
        generateAboutPageSchema(),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'About Us & Master Plumber Leadership', url: `${BASE_URL}/about` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/blog') {
    return {
      title: 'Atlanta Plumbing Blog & Weekly Guides | 2026 Advice',
      description: 'Atlanta plumbing guides, 2026 local repair costs, drain cleaning tips, water heater troubleshooting, and code compliance advice updated weekly.',
      canonicalUrl: `${BASE_URL}/blog`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Technical Knowledge Base & Guides',
      schemas: [
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBlogCollectionSchema(publishedPosts),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Blog & Weekly Guides', url: `${BASE_URL}/blog` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/contact') {
    return {
      title: 'Contact Atlanta Plumbing | 24/7 Dispatch (877) 549-0728',
      description: 'Contact Atlanta Plumbing 24/7 for emergency repairs, drain cleaning, and free estimates across Metro Atlanta. Call (877) 549-0728 or book online.',
      canonicalUrl: `${BASE_URL}/contact`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Headquarters & 24/7 Dispatch Desk',
      schemas: [
        generateContactPageSchema(),
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Contact & 24/7 Dispatch', url: `${BASE_URL}/contact` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/privacy') {
    return {
      title: 'Privacy Policy & Network Terms | Atlanta Plumbing GA',
      description: 'Read the privacy policy and user data protections for Atlanta Plumbing. Learn how we secure your personal information. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/privacy`,
      ogType: 'website',
      schemas: [
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Privacy Policy', url: `${BASE_URL}/privacy` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/terms') {
    return {
      title: 'Terms of Service & Agreements | Atlanta Plumbing GA',
      description: 'Review terms of service and network guidelines for Atlanta Plumbing. Transparent service policies and customer agreements. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/terms`,
      ogType: 'website',
      schemas: [
        generateLocalBusinessSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Terms of Service', url: `${BASE_URL}/terms` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/diagnostics') {
    return {
      title: 'Plumbing Diagnostic Tool & Cost Estimator | Atlanta',
      description: 'Troubleshoot Atlanta plumbing issues instantly. Diagnose low pressure, clogged drains, water heaters, and slab leaks with 2026 costs.',
      canonicalUrl: `${BASE_URL}/diagnostics`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Interactive Diagnostic Tool & Cost Estimator',
      schemas: [
        generateLocalBusinessSchema(),
        generateWebApplicationSchema(),
        generateFAQSchema(DIAGNOSTIC_FAQS),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Plumbing Diagnostic Tool', url: `${BASE_URL}/diagnostics` }
        ])
      ].filter(Boolean) as object[]
    };
  }

  if (cleanPath === '/editorial-standards') {
    return {
      title: 'Editorial Standards & Review Policy | Atlanta Plumber',
      description: 'Our technical editorial guidelines, master plumber peer-review process, and Georgia plumbing code verification standards. Call (877) 549-0728.',
      canonicalUrl: `${BASE_URL}/editorial-standards`,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Technical Editorial Standards & Review Policy',
      schemas: [
        generateWebPageSchema(
          'Editorial Standards, Fact-Checking & Technical Policy',
          'Our technical editorial guidelines, master plumber peer-review workflow, zero-commercial-bias policy, and code verification standards complying with 2026 search quality guidelines.',
          `${BASE_URL}/editorial-standards`
        ),
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Editorial Standards', url: `${BASE_URL}/editorial-standards` }
        ])
      ].filter(Boolean) as object[]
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
        canonicalUrl: `${BASE_URL}/service/${service.slug}`,
        ogType: 'website',
        ogImage: service.imageUrl || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
        ogImageAlt: `${service.title} in Atlanta GA`,
        schemas: [
          generateLocalBusinessSchema(),
          generateServiceSchema(service),
          generateServiceHowToSchema(service),
          generateFAQSchema(service.faqs),
          generateBreadcrumbSchema([
            { name: 'Home', url: BASE_URL },
            { name: 'Services', url: `${BASE_URL}/services` },
            { name: service.title, url: `${BASE_URL}/service/${service.slug}` }
          ])
        ].filter(Boolean) as object[]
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
        canonicalUrl: `${BASE_URL}/locations/${neighborhood.slug}`,
        ogType: 'website',
        ogImage: neighborhood.imageUrl || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
        ogImageAlt: `Emergency Plumber in ${neighborhood.name} GA`,
        schemas: [
          generateLocalBusinessSchema(),
          generateLocationSchema(neighborhood),
          generateFAQSchema(neighborhood.faqs),
          generateBreadcrumbSchema([
            { name: 'Home', url: BASE_URL },
            { name: 'Service Areas', url: `${BASE_URL}/service-area` },
            { name: `Plumber ${neighborhood.name}`, url: `${BASE_URL}/locations/${neighborhood.slug}` }
          ])
        ].filter(Boolean) as object[]
      };
    }
  }

  // Dynamic Blog Detail Pages
  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = getBlogPostBySlug(slug);
    if (post) {
      return {
        title: post.metaTitle || `${post.title} | Atlanta Plumbing`,
        description: post.metaDescription,
        canonicalUrl: `${BASE_URL}/blog/${post.slug}`,
        ogType: 'article',
        ogImage: post.imageUrl,
        ogImageAlt: post.imageAlt || post.title,
        article: {
          publishedTime: `${post.publishDate}T08:00:00-05:00`,
          modifiedTime: `${post.publishDate}T08:00:00-05:00`,
          section: post.category,
          author: post.author.name
        },
        schemas: [
          generateLocalBusinessSchema(),
          generateAuthorSchema(),
          generateArticleSchema(post),
          generateBreadcrumbSchema([
            { name: 'Home', url: BASE_URL },
            { name: 'Blog', url: `${BASE_URL}/blog` },
            { name: post.category, url: `${BASE_URL}/blog?category=${encodeURIComponent(post.category)}` },
            { name: post.title, url: `${BASE_URL}/blog/${post.slug}` }
          ]),
          extractHowToFromMarkdown(post),
          generateFAQSchema(post.faqs || [])
        ].filter(Boolean) as object[]
      };
    }
  }

  // Fallback 404
  return {
    title: '404 Page Not Found | 24/7 Emergency Atlanta Plumbing',
    description: 'The requested page could not be found. Return to the Atlanta Plumbing homepage or call our 24/7 emergency dispatch line at (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/404`,
    noIndex: true
  };
}

function generateDynamicSitemap(): string {
  const currentDate = getCurrentDateString();
  const publishedPosts = getPublishedBlogPosts(currentDate);

  const staticUrls = [
    { loc: `${BASE_URL}`, priority: '1.0', changefreq: 'daily', lastmod: currentDate },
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
  const defaultImage = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80';
  const ogImg = seo.ogImage || defaultImage;
  const ogImgAlt = seo.ogImageAlt || 'Atlanta Plumbing 24/7 Emergency Dispatch Truck and Master Plumber Team';
  const ogTypeVal = seo.ogType || 'website';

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

  // Replace or add og:type
  if (/<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:type"\s+content=".*?"\s*\/?>/i, `<meta property="og:type" content="${ogTypeVal}" />`);
  }

  // Replace or add og:title
  if (/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:title"\s+content=".*?"\s*\/?>/i, `<meta property="og:title" content="${escapeHtml(seo.title)}" />`);
  }

  // Replace or add og:description
  if (/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:description"\s+content=".*?"\s*\/?>/i, `<meta property="og:description" content="${escapeHtml(seo.description)}" />`);
  }

  // Replace or add og:image
  if (/<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:image"\s+content=".*?"\s*\/?>/i, `<meta property="og:image" content="${ogImg}" />`);
  }

  // Replace or add og:image:alt
  if (/<meta\s+property="og:image:alt"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+property="og:image:alt"\s+content=".*?"\s*\/?>/i, `<meta property="og:image:alt" content="${escapeHtml(ogImgAlt)}" />`);
  }

  // Replace or add twitter:title
  if (/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="twitter:title"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`);
  }

  // Replace or add twitter:description
  if (/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="twitter:description"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`);
  }

  // Replace or add twitter:image
  if (/<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="twitter:image"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:image" content="${ogImg}" />`);
  }

  // Replace or add twitter:image:alt
  if (/<meta\s+name="twitter:image:alt"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="twitter:image:alt"\s+content=".*?"\s*\/?>/i, `<meta name="twitter:image:alt" content="${escapeHtml(ogImgAlt)}" />`);
  }

  // Article metadata tags for blog posts
  if (seo.ogType === 'article' && seo.article) {
    const articleTags = [
      seo.article.publishedTime ? `    <meta property="article:published_time" content="${seo.article.publishedTime}" />` : '',
      seo.article.modifiedTime ? `    <meta property="article:modified_time" content="${seo.article.modifiedTime}" />` : '',
      seo.article.section ? `    <meta property="article:section" content="${escapeHtml(seo.article.section)}" />` : '',
      seo.article.author ? `    <meta property="article:author" content="${escapeHtml(seo.article.author)}" />` : ''
    ].filter(Boolean).join('\n');

    if (articleTags) {
      result = result.replace('</head>', `${articleTags}\n  </head>`);
    }
  }

  // Robots & Googlebot tags
  const robotsDirective = seo.noIndex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  if (/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="robots"\s+content=".*?"\s*\/?>/i, `<meta name="robots" content="${robotsDirective}" />`);
  } else {
    result = result.replace('</head>', `  <meta name="robots" content="${robotsDirective}" />\n</head>`);
  }
  if (/<meta\s+name="googlebot"\s+content=".*?"\s*\/?>/i.test(result)) {
    result = result.replace(/<meta\s+name="googlebot"\s+content=".*?"\s*\/?>/i, `<meta name="googlebot" content="${robotsDirective}" />`);
  } else {
    result = result.replace('</head>', `  <meta name="googlebot" content="${robotsDirective}" />\n</head>`);
  }

  // Inject JSON-LD Schema scripts server-side into head for Google rich results
  if (seo.schemas && seo.schemas.length > 0) {
    const schemaScripts = seo.schemas
      .map(
        (schema) =>
          `    <script type="application/ld+json" class="dynamic-schema">\n${JSON.stringify(schema, null, 2)}\n    </script>`
      )
      .join('\n');
    result = result.replace('</head>', `${schemaScripts}\n  </head>`);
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
    if (pathWithoutQuery === '/index.html' || pathWithoutQuery === '/home') {
      return res.redirect(301, `/${query}`);
    }

    if (pathWithoutQuery === '/free-quote' || pathWithoutQuery === '/free-estimate' || pathWithoutQuery === '/estimate' || pathWithoutQuery === '/pricing' || pathWithoutQuery === '/rates') {
      return res.redirect(301, `/quote${query}`);
    }

    if (pathWithoutQuery === '/diagnostic-tool' || pathWithoutQuery === '/troubleshooter' || pathWithoutQuery === '/diagnostics-tool') {
      return res.redirect(301, `/diagnostics${query}`);
    }

    if (pathWithoutQuery === '/editorial-policy') {
      return res.redirect(301, `/editorial-standards${query}`);
    }

    // Redirect /service-area/:slug to /locations/:slug
    if (pathWithoutQuery.startsWith('/service-area/') && pathWithoutQuery !== '/service-area/' && pathWithoutQuery !== '/service-area') {
      const slug = pathWithoutQuery.replace(/^\/service-area\//, '').replace(/\/$/, '');
      if (slug) {
        return res.redirect(301, `/locations/${slug}${query}`);
      }
    }

    // Redirect /location/:slug to /locations/:slug
    if (pathWithoutQuery.startsWith('/location/')) {
      const slug = pathWithoutQuery.replace(/^\/location\//, '').replace(/\/$/, '');
      if (slug) {
        return res.redirect(301, `/locations/${slug}${query}`);
      }
    }

    // Redirect /service-areas, /locations, /areas to /service-area
    if (['/service-areas', '/service-areas/', '/locations', '/locations/', '/areas', '/areas/', '/coverage', '/coverage/'].includes(pathWithoutQuery)) {
      return res.redirect(301, `/service-area${query}`);
    }

    // Redirect /service to /services
    if (pathWithoutQuery === '/service' || pathWithoutQuery === '/service/' || pathWithoutQuery === '/services/') {
      return res.redirect(301, `/services${query}`);
    }

    // Redirect /services/:slug to /service/:slug
    if (pathWithoutQuery.startsWith('/services/')) {
      const slug = pathWithoutQuery.replace(/^\/services\//, '').replace(/\/$/, '');
      if (slug) {
        return res.redirect(301, `/service/${slug}${query}`);
      }
    }

    // Redirect /posts/:slug, /post/:slug, /articles/:slug, /article/:slug to /blog/:slug
    if (/^\/(posts|post|articles|article)\//.test(pathWithoutQuery)) {
      const slug = pathWithoutQuery.replace(/^\/(posts|post|articles|article)\//, '').replace(/\/$/, '');
      if (slug) {
        return res.redirect(301, `/blog/${slug}${query}`);
      }
    }

    // Redirect /posts, /articles, /news to /blog
    if (['/posts', '/posts/', '/articles', '/articles/', '/news', '/news/'].includes(pathWithoutQuery)) {
      return res.redirect(301, `/blog${query}`);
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
        const robotsHeader = seo.noIndex
          ? 'noindex, nofollow'
          : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

        res.status(statusCode).set({
          'Content-Type': 'text/html; charset=utf-8',
          'X-Robots-Tag': robotsHeader
        }).send(renderedHtml);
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
          const robotsHeader = seo.noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

          return res.status(statusCode).set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Robots-Tag': robotsHeader
          }).send(renderedHtml);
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
