export interface MetaTagProps {
  title: string;
  description: string;
  canonicalUrl?: string;
  prevUrl?: string;
  nextUrl?: string;
  ogType?: string;
  ogImage?: string;
  ogImageAlt?: string;
  schemas?: object[];
  noIndex?: boolean;
  omitRobotsMeta?: boolean;
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    author?: string;
  };
}

const BASE_CANONICAL_DOMAIN = 'https://atlantaplumbings.com';

export const normalizeCanonicalUrl = (url?: string): string => {
  if (!url) {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname.toLowerCase();
      const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
      const params = new URLSearchParams(window.location.search);
      const pageParam = params.get('page');
      const base = cleanPath === '/' ? BASE_CANONICAL_DOMAIN : `${BASE_CANONICAL_DOMAIN}${cleanPath}`;
      return cleanPath === '/blog' && pageParam && Number(pageParam) > 1 ? `${base}?page=${Number(pageParam)}` : base;
    }
    return BASE_CANONICAL_DOMAIN;
  }

  const clean = url.trim();

  if (clean.startsWith('/')) {
    const parsed = new URL(clean, BASE_CANONICAL_DOMAIN);
    const pathname = parsed.pathname.toLowerCase();
    const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const pageParam = parsed.searchParams.get('page');
    const base = cleanPath === '/' ? BASE_CANONICAL_DOMAIN : `${BASE_CANONICAL_DOMAIN}${cleanPath}`;
    return cleanPath === '/blog' && pageParam && Number(pageParam) > 1 ? `${base}?page=${Number(pageParam)}` : base;
  }

  try {
    const parsed = new URL(clean);
    const pathname = parsed.pathname.toLowerCase();
    const cleanPath = pathname.length > 1 && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
    const pageParam = parsed.searchParams.get('page');
    const base = cleanPath === '/' ? BASE_CANONICAL_DOMAIN : `${BASE_CANONICAL_DOMAIN}${cleanPath}`;
    return cleanPath === '/blog' && pageParam && Number(pageParam) > 1 ? `${base}?page=${Number(pageParam)}` : base;
  } catch {
    return clean;
  }
};

function syncHeadRelLink(rel: 'prev' | 'next', href?: string) {
  const existing = document.querySelectorAll(`link[rel="${rel}"]`);
  if (!href) {
    existing.forEach((el) => el.remove());
    return;
  }
  if (existing.length > 1) {
    existing.forEach((el, idx) => {
      if (idx > 0) el.remove();
    });
  }
  let link = document.querySelector(`link[rel="${rel}"]`);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export const updateSEOMetadata = ({
  title,
  description,
  canonicalUrl,
  prevUrl,
  nextUrl,
  ogType = 'website',
  ogImage = 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
  ogImageAlt = 'Atlanta Plumbing Services - Emergency Plumber in Atlanta GA',
  schemas = [],
  noIndex = false,
  omitRobotsMeta = false,
  article
}: MetaTagProps) => {
  const normalizedCanonical = normalizeCanonicalUrl(canonicalUrl);

  document.title = title;

  let metaDescription = document.querySelector('meta[name="description"]');
  if (!metaDescription) {
    metaDescription = document.createElement('meta');
    metaDescription.setAttribute('name', 'description');
    document.head.appendChild(metaDescription);
  }
  metaDescription.setAttribute('content', description);

  if (omitRobotsMeta) {
    document.querySelectorAll('meta[name="robots"], meta[name="googlebot"]').forEach((el) => el.remove());
  } else {
    const robotsContent = noIndex
      ? 'noindex, nofollow'
      : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

    let robotsTag = document.querySelector('meta[name="robots"]');
    if (!robotsTag) {
      robotsTag = document.createElement('meta');
      robotsTag.setAttribute('name', 'robots');
      document.head.appendChild(robotsTag);
    }
    robotsTag.setAttribute('content', robotsContent);

    let googlebotTag = document.querySelector('meta[name="googlebot"]');
    if (!googlebotTag) {
      googlebotTag = document.createElement('meta');
      googlebotTag.setAttribute('name', 'googlebot');
      document.head.appendChild(googlebotTag);
    }
    googlebotTag.setAttribute('content', robotsContent);
  }

  const canonicalLinks = document.querySelectorAll('link[rel="canonical"]');
  if (canonicalLinks.length > 1) {
    canonicalLinks.forEach((link, idx) => {
      if (idx > 0) link.remove();
    });
  }

  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', normalizedCanonical);

  syncHeadRelLink('prev', prevUrl);
  syncHeadRelLink('next', nextUrl);

  const ogTags: Record<string, string> = {
    'og:title': title,
    'og:description': description,
    'og:type': ogType,
    'og:url': normalizedCanonical,
    'og:image': ogImage,
    'og:image:alt': ogImageAlt,
    'og:image:width': '1200',
    'og:image:height': '630',
    'og:site_name': 'Atlanta Plumbing Services',
    'og:locale': 'en_US'
  };

  if (ogType === 'article' && article) {
    if (article.publishedTime) ogTags['article:published_time'] = article.publishedTime;
    if (article.modifiedTime) ogTags['article:modified_time'] = article.modifiedTime;
    if (article.section) ogTags['article:section'] = article.section;
    if (article.author) ogTags['article:author'] = article.author;
  }

  Object.entries(ogTags).forEach(([property, content]) => {
    let tag = document.querySelector(`meta[property="${property}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('property', property);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  const twitterTags: Record<string, string> = {
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': ogImage,
    'twitter:image:alt': ogImageAlt,
    'twitter:site': '@AtlantaPlumbing'
  };

  Object.entries(twitterTags).forEach(([name, content]) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  const namedMetaTags: Record<string, string> = {
    'geo.region': 'US-GA',
    'geo.placename': 'Atlanta',
    'geo.position': '33.7570;-84.3725',
    'ICBM': '33.7570, -84.3725',
    'author': 'Marcus Vance, Georgia State-Licensed Master Plumber'
  };

  Object.entries(namedMetaTags).forEach(([name, content]) => {
    let tag = document.querySelector(`meta[name="${name}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute('name', name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  });

  const existingScripts = document.querySelectorAll('script[type="application/ld+json"].dynamic-schema');
  existingScripts.forEach((script) => script.remove());

  schemas.forEach((schemaData) => {
    if (!schemaData) return;
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.className = 'dynamic-schema';
    script.text = JSON.stringify(schemaData);
    document.head.appendChild(script);
  });
};
