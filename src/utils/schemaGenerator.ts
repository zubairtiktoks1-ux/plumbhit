import { BUSINESS_INFO } from '../data/businessInfo';
import { ServiceItem, NeighborhoodItem, BlogPost, CustomerReview } from '../types';

export const generateLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'PlumbingContractor'],
    '@id': 'https://atlantaplumbings.com/#business',
    'name': BUSINESS_INFO.name,
    'legalName': BUSINESS_INFO.legalName,
    'alternateName': 'Atlanta Plumbing GA',
    'description': 'Atlanta Plumbing is Atlanta\'s premier 24/7 emergency local plumbing company providing water heater repair, drain cleaning, sewer line replacement, leak detection, and commercial plumbing across Metro Atlanta.',
    'url': 'https://atlantaplumbings.com',
    'telephone': BUSINESS_INFO.phone,
    'email': BUSINESS_INFO.email,
    'priceRange': '$$',
    'image': 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    'logo': 'https://atlantaplumbings.com/logo.png',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': BUSINESS_INFO.address.streetAddress,
      'addressLocality': BUSINESS_INFO.address.locality,
      'addressRegion': BUSINESS_INFO.address.region,
      'postalCode': BUSINESS_INFO.address.postalCode,
      'addressCountry': BUSINESS_INFO.address.country
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': BUSINESS_INFO.geo.latitude,
      'longitude': BUSINESS_INFO.geo.longitude
    },
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59'
      }
    ],
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta' },
      { '@type': 'City', 'name': 'Buckhead' },
      { '@type': 'City', 'name': 'Midtown Atlanta' },
      { '@type': 'City', 'name': 'Decatur' },
      { '@type': 'City', 'name': 'Sandy Springs' },
      { '@type': 'City', 'name': 'Alpharetta' },
      { '@type': 'City', 'name': 'Roswell' },
      { '@type': 'City', 'name': 'Marietta' },
      { '@type': 'City', 'name': 'Smyrna' },
      { '@type': 'City', 'name': 'Dunwoody' },
      { '@type': 'City', 'name': 'Brookhaven' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Plumbing Services',
      'itemListElement': [
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': '24/7 Emergency Plumbing' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Drain Cleaning & Hydro-Jetting' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Water Heater Repair & Installation' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Trenchless Sewer Line Replacement' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Leak Detection & Slab Repair' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Whole House PEX Repiping' } }
      ]
    },
    'sameAs': [
      BUSINESS_INFO.socials.googleBusiness,
      BUSINESS_INFO.socials.facebook,
      BUSINESS_INFO.socials.yelp
    ]
  };
};

export const generateServiceSchema = (service: ServiceItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://atlantaplumbings.com/service/${service.slug}#service`,
    'name': service.title,
    'serviceType': service.category || 'Plumbing Service',
    'description': service.metaDescription,
    'provider': {
      '@type': ['LocalBusiness', 'PlumbingContractor'],
      'name': BUSINESS_INFO.name,
      'telephone': BUSINESS_INFO.phone,
      'url': 'https://atlantaplumbings.com',
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BUSINESS_INFO.address.streetAddress,
        'addressLocality': BUSINESS_INFO.address.locality,
        'addressRegion': BUSINESS_INFO.address.region,
        'postalCode': BUSINESS_INFO.address.postalCode,
        'addressCountry': BUSINESS_INFO.address.country
      }
    },
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': `${service.title} Solutions`,
      'itemListElement': (service.commonProblems || []).map((prob) => ({
        '@type': 'Offer',
        'itemOffered': {
          '@type': 'Service',
          'name': prob
        }
      }))
    },
    'offers': {
      '@type': 'Offer',
      'availability': 'https://schema.org/InStock',
      'priceCurrency': 'USD',
      'description': 'Upfront flat-rate estimate guaranteed prior to work commencement'
    }
  };
};

export const generateLocationSchema = (neighborhood: NeighborhoodItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'PlumbingContractor'],
    '@id': `https://atlantaplumbings.com/locations/${neighborhood.slug}#local-service`,
    'name': `${BUSINESS_INFO.name} - ${neighborhood.name}`,
    'description': neighborhood.metaDescription || `Local emergency plumber servicing ${neighborhood.name}, GA in ${neighborhood.county}. Fast ${neighborhood.averageResponseTime} response.`,
    'url': `https://atlantaplumbings.com/locations/${neighborhood.slug}`,
    'telephone': BUSINESS_INFO.phone,
    'email': BUSINESS_INFO.email,
    'priceRange': '$$',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': BUSINESS_INFO.address.streetAddress,
      'addressLocality': neighborhood.name,
      'addressRegion': 'GA',
      'postalCode': neighborhood.zipCodes[0] || '30309',
      'addressCountry': 'US'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': BUSINESS_INFO.geo.latitude,
      'longitude': BUSINESS_INFO.geo.longitude
    },
    'areaServed': {
      '@type': 'AdministrativeArea',
      'name': `${neighborhood.name}, Atlanta, GA`,
      'containsPlace': (neighborhood.zipCodes || []).map((zip) => ({
        '@type': 'PostalCode',
        'postalCode': zip
      }))
    }
  };
};

export const generateFAQSchema = (faqs: { question: string; answer: string }[]) => {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };
};

export const generateBreadcrumbSchema = (crumbs: { name: string; url: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    'itemListElement': crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': crumb.name,
      'item': crumb.url
    }))
  };
};

export const generateArticleSchema = (post: BlogPost) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `https://atlantaplumbings.com/blog/${post.slug}#article`,
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `https://atlantaplumbings.com/blog/${post.slug}`
    },
    'headline': post.title,
    'description': post.metaDescription,
    'image': post.imageUrl,
    'datePublished': post.publishDate,
    'dateModified': post.publishDate,
    'articleSection': post.category,
    'inLanguage': 'en-US',
    'author': {
      '@type': 'Person',
      'name': post.author.name,
      'jobTitle': post.author.role,
      'image': post.author.avatarUrl,
      'worksFor': {
        '@type': 'Organization',
        'name': BUSINESS_INFO.name
      }
    },
    'publisher': {
      '@type': 'Organization',
      'name': BUSINESS_INFO.name,
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://atlantaplumbings.com/logo.png'
      }
    }
  };
};

export const generateBlogCollectionSchema = (posts: BlogPost[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://atlantaplumbings.com/blog#collection',
    'name': 'Atlanta Plumbing Authority Blog & Weekly Guides',
    'description': 'Expert plumbing guides, 2026 local cost breakdowns, maintenance tips, and emergency troubleshooting for Atlanta GA homeowners.',
    'url': 'https://atlantaplumbings.com/blog',
    'publisher': {
      '@type': 'Organization',
      'name': BUSINESS_INFO.name,
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://atlantaplumbings.com/logo.png'
      }
    },
    'mainEntity': {
      '@type': 'ItemList',
      'itemListElement': posts.map((post, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'url': `https://atlantaplumbings.com/blog/${post.slug}`,
        'name': post.title
      }))
    }
  };
};

