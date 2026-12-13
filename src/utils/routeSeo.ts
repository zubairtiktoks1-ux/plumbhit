import { HOME_FAQS } from '../data/homeFaqs';
import { DIAGNOSTIC_FAQS } from '../data/diagnosticFaqs';
import { OPEN_NOW_FAQS } from '../data/openNowFaqs';
import { QUOTE_FAQS } from '../data/quoteFaqs';

const BASE_URL = 'https://atlantaplumbings.com';
import { SERVICES_DATA } from '../data/servicesData';
import { NEIGHBORHOODS_DATA } from '../data/neighborhoodsData';
import {
  generateWebSiteSchema,
  generateLocalBusinessSchema,
  generateServiceCatalogSchema,
  generateOpenNowServiceSchema,
  generateFAQSchema,
  generateBreadcrumbSchema,
  generateAuthorSchema,
  generateWebApplicationSchema,
  generateContactPageSchema,
  generateAboutPageSchema,
  generateCollectionPageSchema,
  generateWebPageSchema,
  generateBlogCollectionSchema,
  generateServiceSchema,
  generateServiceHowToSchema,
  generateLocationSchema,
  generateArticleSchema,
  extractHowToFromMarkdown
} from './schemaGenerator';
import { BlogPost, BlogPostSummary } from '../types';
import { MetaTagProps } from './seoHelper';

export const STATIC_ROUTE_SEO = {
  home: (): MetaTagProps => ({
    title: '24-Hour Plumber Atlanta GA — Open Now | Atlanta Plumbing Services',
    description:
      'Need a 24-hour plumber in Atlanta open now? Call (877) 549-0728 for same-day licensed dispatch—burst pipes, drains, toilets, gas leaks & water heaters.',
    canonicalUrl: BASE_URL,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Atlanta Plumbing Services 24/7 Emergency Dispatch Truck and Master Plumber Team',
    schemas: [
      generateWebSiteSchema(),
      generateLocalBusinessSchema(),
      generateServiceCatalogSchema(),
      generateAuthorSchema(),
      generateFAQSchema(HOME_FAQS, BASE_URL),
      generateBreadcrumbSchema([{ name: 'Home', url: BASE_URL }])
    ].filter(Boolean) as object[]
  }),

  services: (): MetaTagProps => ({
    title: 'Plumbing Services Atlanta GA | 19 Licensed Solutions',
    description:
      'Licensed Atlanta plumbing services for burst leaks, clogged drains, toilets, gas lines, repiping & water heaters. Clear written quotes first: (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/services`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Atlanta Plumbing Services 19 Master Plumbing Solutions',
    schemas: [
      generateLocalBusinessSchema(),
      generateServiceCatalogSchema(),
      generateCollectionPageSchema(
        'Atlanta Master Plumbing Services Directory',
        '19 specialized emergency, residential, and commercial plumbing solutions across Metro Atlanta with itemized written on-site estimates.',
        `${BASE_URL}/services`,
        SERVICES_DATA.map((s) => ({ name: s.title, url: `${BASE_URL}/service/${s.slug}` }))
      ),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Services', url: `${BASE_URL}/services` }
      ])
    ]
  }),

  serviceArea: (): MetaTagProps => ({
    title: 'Atlanta Plumber Service Areas | 33 Metro GA Dispatch Zones',
    description:
      'Local 24/7 plumbers in Buckhead, Midtown, Decatur, Sandy Springs, Marietta, Roswell & 27 Metro Atlanta communities. Fast dispatch: (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/service-area`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Metro Atlanta 33 Neighborhood Plumber Dispatch Zones',
    schemas: [
      generateLocalBusinessSchema(),
      generateCollectionPageSchema(
        'Metro Atlanta Plumbing Service Areas & Neighborhood Hubs',
        '33 local dispatch hubs across Fulton, DeKalb, Cobb, and Gwinnett counties with 25-35 minute rapid arrival.',
        `${BASE_URL}/service-area`,
        NEIGHBORHOODS_DATA.map((n) => ({ name: `${n.name} Plumber`, url: `${BASE_URL}/locations/${n.slug}` }))
      ),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Service Areas', url: `${BASE_URL}/service-area` }
      ])
    ]
  }),

  diagnostics: (): MetaTagProps => ({
    title: 'Diagnose & Fix Atlanta Plumbing Issues in 30 Sec (2026)',
    description:
      'Troubleshoot 22 Atlanta plumbing problems fast: get emergency shutoff steps, Georgia code fixes & same-day licensed dispatch. Call (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/diagnostics`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Atlanta Plumbing Services Interactive Diagnostic Tool & Code Checker',
    schemas: [
      generateLocalBusinessSchema(),
      generateWebApplicationSchema(),
      generateFAQSchema(DIAGNOSTIC_FAQS, `${BASE_URL}/diagnostics`),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Plumbing Diagnostic Tool', url: `${BASE_URL}/diagnostics` }
      ])
    ].filter(Boolean) as object[]
  }),

  plumberOpenNow: (): MetaTagProps => ({
    title: 'Plumber Atlanta Open Now | 24-Hour & After-Hours Dispatch',
    description:
      'Need a plumber in Atlanta open now? Call (877) 549-0728 for live 24-hour & after-hours technician availability for leaks, burst pipes, drains, toilets & water heaters.',
    canonicalUrl: `${BASE_URL}/plumber-atlanta-open-now`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Licensed local plumber loading diagnostic tools and pipe repair fittings into a service truck in Atlanta, GA',
    schemas: [
      generateLocalBusinessSchema(),
      generateOpenNowServiceSchema(),
      generateFAQSchema(OPEN_NOW_FAQS, `${BASE_URL}/plumber-atlanta-open-now`),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Services', url: `${BASE_URL}/services` },
        { name: 'Plumber Atlanta Open Now', url: `${BASE_URL}/plumber-atlanta-open-now` }
      ])
    ].filter(Boolean) as object[]
  }),

  quote: (): MetaTagProps => ({
    title: 'Plumbers With Free Quotes & Estimates Atlanta | Atlanta Plumbing',
    description:
      'Looking for plumbers with free quotes in Atlanta? Submit a no-obligation online quote request or call (877) 549-0728 for itemized written on-site estimates.',
    canonicalUrl: `${BASE_URL}/quote`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Request a Plumbing Service Estimate in Atlanta GA',
    schemas: [
      generateLocalBusinessSchema(),
      generateWebPageSchema(
        'Request a Free No-Obligation Plumbing Quote & Written On-Site Estimate',
        'Submit a free online plumbing quote request or call for emergency repairs, drain cleaning, water heaters, and sewer replacement across Metro Atlanta.',
        `${BASE_URL}/quote`
      ),
      generateFAQSchema(QUOTE_FAQS, `${BASE_URL}/quote`),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Request Estimate', url: `${BASE_URL}/quote` }
      ])
    ].filter(Boolean) as object[]
  }),

  contact: (): MetaTagProps => ({
    title: 'Call 24/7 Atlanta Plumber Dispatch | (877) 549-0728 Now',
    description:
      'Book immediate plumbing dispatch in Atlanta at (877) 549-0728 or 701 John Wesley Dobbs Ave NE. Same-day repairs & written quotes 24/7.',
    canonicalUrl: `${BASE_URL}/contact`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Atlanta Plumbing Services Headquarters & 24/7 Dispatch Desk',
    schemas: [
      generateContactPageSchema(),
      generateLocalBusinessSchema(),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Contact', url: `${BASE_URL}/contact` }
      ])
    ]
  }),

  about: (): MetaTagProps => ({
    title: 'About Atlanta Plumbing Services | Licensed Local Plumbers',
    description:
      'Meet our Atlanta plumbing team led by GA State-Licensed Master Plumber Marcus Vance. Clear written quotes & reliable repairs: (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/about`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Marcus Vance, Chief Master Plumber, Atlanta Plumbing Services',
    schemas: [
      generateAboutPageSchema(),
      generateLocalBusinessSchema(),
      generateAuthorSchema(),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'About Us', url: `${BASE_URL}/about` }
      ])
    ]
  }),

  editorialStandards: (): MetaTagProps => ({
    title: 'Editorial Standards & Code Review | Technical Policy',
    description:
      'Review our technical editorial standards, Master Plumber peer-review workflow, and 2024 IPC Georgia code verification policy. Call (877) 549-0728.',
    canonicalUrl: `${BASE_URL}/editorial-standards`,
    ogType: 'website',
    ogImage: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1200&q=80',
    ogImageAlt: 'Atlanta Plumbing Services Technical Editorial Standards & Review Policy',
    schemas: [
      generateWebPageSchema(
        'Editorial Standards, Fact-Checking & Technical Policy',
        'Technical editorial guidelines, master plumber peer-review workflow, and Georgia code verification standards.',
        `${BASE_URL}/editorial-standards`
      ),
      generateAuthorSchema(),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Editorial Standards', url: `${BASE_URL}/editorial-standards` }
      ])
    ]
  }),

  privacy: (): MetaTagProps => ({
    title: 'Privacy Policy & Dispatch Data | Atlanta Plumbing Services',
    description:
      'Read the Privacy Policy for Atlanta Plumbing Services (atlantaplumbings.com). Learn how dispatch, quote, and customer contact records are protected in GA.',
    canonicalUrl: `${BASE_URL}/privacy`,
    ogType: 'website',
    schemas: [
      generateLocalBusinessSchema(),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Privacy Policy', url: `${BASE_URL}/privacy` }
      ])
    ]
  }),

  terms: (): MetaTagProps => ({
    title: 'Terms of Service & Warranty | Atlanta Plumbing Services',
    description:
      'Review Terms of Service, Georgia State-Licensed Master Plumber dispatch standards, and written workmanship warranty terms for Atlanta Plumbing Services.',
    canonicalUrl: `${BASE_URL}/terms`,
    ogType: 'website',
    schemas: [
      generateLocalBusinessSchema(),
      generateBreadcrumbSchema([
        { name: 'Home', url: BASE_URL },
        { name: 'Terms of Service', url: `${BASE_URL}/terms` }
      ])
    ]
  }),

  blogIndex: (
    publishedPosts: Pick<BlogPost, 'slug' | 'title'>[],
    page = 1,
    totalPages = 1
  ): MetaTagProps => {
    const safePage = Math.max(1, Math.min(page, Math.max(1, totalPages)));
    const canonicalUrl = safePage > 1 ? `${BASE_URL}/blog?page=${safePage}` : `${BASE_URL}/blog`;
    const prevUrl =
      safePage > 1 ? (safePage === 2 ? `${BASE_URL}/blog` : `${BASE_URL}/blog?page=${safePage - 1}`) : undefined;
    const nextUrl = safePage < totalPages ? `${BASE_URL}/blog?page=${safePage + 1}` : undefined;

    const perPage = 18;
    const startIdx = safePage === 1 ? 0 : 1 + (safePage - 1) * perPage;
    const endIdx = safePage === 1 ? 19 : startIdx + perPage;
    const visiblePosts = publishedPosts.slice(startIdx, endIdx);

    const title =
      safePage > 1
        ? `Atlanta Plumbing Solutions Guides — Page ${safePage}/${totalPages}`
        : 'Atlanta Plumbing Troubleshooting & Repair Guides (2026)';

    const description =
      safePage > 1
        ? `Page ${safePage} of ${totalPages}: Solve Atlanta leaks, drains, water heaters & sewer issues with 2024 IPC code guides or call 24/7: (877) 549-0728.`
        : 'Solve leaks, clogged drains, water heater faults & sewer backups with 365 Georgia code repair guides or book 24/7 dispatch at (877) 549-0728.';

    return {
      title,
      description,
      canonicalUrl,
      prevUrl,
      nextUrl,
      ogType: 'website',
      ogImage: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
      ogImageAlt: 'Atlanta Plumbing Services Technical Knowledge Base & Guides',
      schemas: [
        generateLocalBusinessSchema(),
        generateAuthorSchema(),
        generateBlogCollectionSchema(visiblePosts as BlogPostSummary[], canonicalUrl, safePage),
        generateBreadcrumbSchema([
          { name: 'Home', url: BASE_URL },
          { name: 'Blog & Weekly Guides', url: `${BASE_URL}/blog` }
        ])
      ]
    };
  },

  notFound: (pathUrl = `${BASE_URL}/404`): MetaTagProps => ({
    title: '404 Page Not Found | Atlanta Plumbing Services',
    description:
      'The requested page could not be found. Return to Atlanta Plumbing Services or call our 24/7 emergency dispatch line at (877) 549-0728.',
    canonicalUrl: pathUrl,
    ogType: 'website',
    noIndex: true
  })
};

export function buildBlogPostSeo(post: BlogPost): MetaTagProps {
  const schemas: object[] = [
    generateLocalBusinessSchema(),
    generateAuthorSchema(),
    generateArticleSchema(post),
    generateBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Blog', url: `${BASE_URL}/blog` },
      { name: post.title, url: `${BASE_URL}/blog/${post.slug}` }
    ])
  ];

  const howToSchema = extractHowToFromMarkdown(post);
  if (howToSchema) schemas.push(howToSchema);

  if (post.faqs && post.faqs.length > 0) {
    const faqSchema = generateFAQSchema(post.faqs, `${BASE_URL}/blog/${post.slug}`);
    if (faqSchema) schemas.push(faqSchema);
  }

  return {
    title: post.metaTitle || `${post.title} | Atlanta Plumbing Services`,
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
    schemas
  };
}

export function buildServiceSeo(slug: string): MetaTagProps | null {
  const service = SERVICES_DATA.find((s) => s.slug === slug);
  if (!service) return null;
  const schemas: object[] = [
    generateLocalBusinessSchema(),
    generateServiceSchema(service),
    generateServiceHowToSchema(service),
    generateFAQSchema(service.faqs, `${BASE_URL}/service/${service.slug}`),
    generateBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Services', url: `${BASE_URL}/services` },
      { name: service.title, url: `${BASE_URL}/service/${service.slug}` }
    ])
  ].filter(Boolean) as object[];

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    canonicalUrl: `${BASE_URL}/service/${service.slug}`,
    ogType: 'website',
    ogImage: service.imageUrl,
    ogImageAlt: service.imageAlt || `${service.title} in Atlanta GA`,
    noIndex: false,
    schemas
  };
}

export function buildLocationSeo(slug: string): MetaTagProps | null {
  const nh = NEIGHBORHOODS_DATA.find((n) => n.slug === slug);
  if (!nh) return null;
  const schemas: object[] = [
    generateLocalBusinessSchema(),
    generateLocationSchema(nh),
    generateFAQSchema(nh.faqs, `${BASE_URL}/locations/${nh.slug}`),
    generateBreadcrumbSchema([
      { name: 'Home', url: BASE_URL },
      { name: 'Service Areas', url: `${BASE_URL}/service-area` },
      { name: `Plumber ${nh.name}`, url: `${BASE_URL}/locations/${nh.slug}` }
    ])
  ].filter(Boolean) as object[];

  return {
    title: nh.metaTitle,
    description: nh.metaDescription,
    canonicalUrl: `${BASE_URL}/locations/${nh.slug}`,
    ogType: 'website',
    ogImage: nh.imageUrl,
    ogImageAlt: nh.imageAlt || `Emergency Plumber in ${nh.name} GA`,
    noIndex: false,
    schemas
  };
}
