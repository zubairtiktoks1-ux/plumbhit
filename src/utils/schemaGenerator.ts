import { BUSINESS_INFO } from '../data/businessInfo';
import { ServiceItem, NeighborhoodItem, BlogPost, CustomerReview } from '../types';

/**
 * Enhanced LocalBusiness / PlumbingContractor Schema with strict E-E-A-T signals
 */
export const generateLocalBusinessSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'PlumbingContractor', 'HomeAndConstructionBusiness'],
    '@id': 'https://atlantaplumbings.com/#business',
    'name': BUSINESS_INFO.name,
    'legalName': BUSINESS_INFO.legalName,
    'alternateName': ['Atlanta Plumbing GA', 'Atlanta Plumbing Company'],
    'description': "Nationwide 24/7 licensed emergency plumbing contractor and certified local dispatch network providing upfront flat-rate water heater repair, drain clearing, trenchless sewer replacement, slab leak detection, and commercial plumbing across all 50 US states.",
    'url': 'https://atlantaplumbings.com',
    'telephone': BUSINESS_INFO.phone,
    'email': BUSINESS_INFO.email,
    'priceRange': '$$',
    'currenciesAccepted': 'USD',
    'paymentAccepted': 'Cash, Credit Card, Debit Card, Check, Financing',
    'publishingPrinciples': 'https://atlantaplumbings.com/editorial-standards',
    'correctionsPolicy': 'https://atlantaplumbings.com/editorial-standards#corrections',
    'isAccessibleForFree': true,
    'knowsAbout': [
      'Emergency Plumbing Repair',
      'Drain Cleaning & Hydro-Jetting',
      'Tankless & Conventional Water Heaters',
      'Trenchless CIPP Sewer Repair',
      'Electronic Acoustic Slab Leak Detection',
      'International Plumbing Code (IPC)',
      'Georgia Minimum Standard Plumbing Code',
      'Commercial Backflow Prevention Assembly Testing'
    ],
    'image': 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80',
    'logo': {
      '@type': 'ImageObject',
      'url': 'https://atlantaplumbings.com/logo.png',
      'width': '512',
      'height': '512'
    },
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
    'hasCredential': [
      {
        '@type': 'EducationalOccupationalCredential',
        'credentialCategory': 'State Professional Contractor License',
        'name': 'Georgia Master Plumber License',
        'recognizedBy': {
          '@type': 'Organization',
          'name': 'State of Georgia Construction Industry Licensing Board'
        },
        'identifier': 'MP209418'
      }
    ],
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': BUSINESS_INFO.rating.value.toString(),
      'reviewCount': BUSINESS_INFO.rating.count.toString(),
      'bestRating': '5',
      'worstRating': '1'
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
      { '@type': 'Country', 'name': 'United States', 'sameAs': 'https://en.wikipedia.org/wiki/United_States' },
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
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
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' },
      { '@type': 'AdministrativeArea', 'name': 'Gwinnett County' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Residential & Commercial Plumbing Services',
      'itemListElement': [
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': '24/7 Emergency Plumbing Repair' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Drain Cleaning & Hydro-Jetting' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Tank & Tankless Water Heater Repair & Installation' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Trenchless CIPP Sewer Line Replacement' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Non-Invasive Acoustic Slab Leak Detection' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Whole House PEX & Copper Repiping' } },
        { '@type': 'Offer', 'itemOffered': { '@type': 'Service', 'name': 'Certified Commercial Backflow Testing' } }
      ]
    },
    'sameAs': [
      BUSINESS_INFO.socials.googleBusiness,
      BUSINESS_INFO.socials.facebook,
      BUSINESS_INFO.socials.yelp
    ]
  };
};

/**
 * Enhanced Service Schema with E-E-A-T Provider Details
 */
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
      { '@type': 'Country', 'name': 'United States', 'sameAs': 'https://en.wikipedia.org/wiki/United_States' },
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
      'price': service.estimatedPriceRange.replace(/[^0-9-]/g, '').split('-')[0] || '150',
      'description': 'Upfront flat-rate estimate guaranteed prior to work commencement. No hidden dispatch charges.'
    }
  };
};

/**
 * Location schema for Atlanta neighborhoods
 */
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

/**
 * Master Author Entity with full E-E-A-T verification
 */
export const generateAuthorSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': 'https://atlantaplumbings.com/about#marcus-vance',
    'name': 'Marcus Vance',
    'jobTitle': 'Master Plumber & Technical Field Director',
    'description': 'Georgia Master Plumber (#MP209418) with over 22 years of commercial and residential plumbing engineering experience across Fulton, Cobb, DeKalb, and Gwinnett counties.',
    'image': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    'sameAs': [
      'https://atlantaplumbings.com/about'
    ],
    'hasCredential': [
      {
        '@type': 'EducationalOccupationalCredential',
        'credentialCategory': 'State License',
        'name': 'State of Georgia Master Plumber Class II (Unrestricted)',
        'identifier': 'MP209418',
        'recognizedBy': {
          '@type': 'Organization',
          'name': 'Georgia State Licensing Board for Master Plumbers'
        }
      }
    ],
    'knowsAbout': [
      'International Plumbing Code (IPC) with Georgia Amendments',
      'Water Heater Diagnostics & Tankless Systems',
      'Hydro-Jetting & CIPP Trenchless Sewer Rehabilitation',
      'Acoustic Electronic Slab Leak Detection',
      'PEX-a & Copper Piping Systems',
      'Commercial Backflow Prevention Assembly Testing'
    ],
    'worksFor': {
      '@type': 'Organization',
      'name': BUSINESS_INFO.name,
      'url': 'https://atlantaplumbings.com'
    }
  };
};

/**
 * Deep E-E-A-T Article Schema with Author Person, Reviewer Person, Speakable & Citation references
 */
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
    'image': {
      '@type': 'ImageObject',
      'url': post.imageUrl,
      'caption': post.imageAlt || post.title
    },
    'datePublished': `${post.publishDate}T08:00:00-05:00`,
    'dateModified': `${post.publishDate}T08:00:00-05:00`,
    'articleSection': post.category,
    'inLanguage': 'en-US',
    'isAccessibleForFree': 'True',
    'publishingPrinciples': 'https://atlantaplumbings.com/editorial-standards',
    'correctionsPolicy': 'https://atlantaplumbings.com/editorial-standards#corrections',
    'author': {
      '@type': 'Person',
      '@id': 'https://atlantaplumbings.com/about#marcus-vance',
      'name': post.author.name,
      'jobTitle': post.author.role,
      'image': post.author.avatarUrl,
      'description': 'Georgia Master Plumber License #MP209418 with 22+ years field experience in Metro Atlanta plumbing repairs.',
      'worksFor': {
        '@type': 'Organization',
        'name': BUSINESS_INFO.name,
        'url': 'https://atlantaplumbings.com'
      }
    },
    'reviewedBy': {
      '@type': 'Person',
      'name': 'David Sterling',
      'jobTitle': 'Senior Plumbing Code Compliance Inspector',
      'description': 'Georgia Certified Journeyman Plumber and Quality Assurance Inspector specializing in 2024 International Plumbing Code (IPC) and Georgia State Building Standards compliance.'
    },
    'publisher': {
      '@type': 'Organization',
      'name': BUSINESS_INFO.name,
      'url': 'https://atlantaplumbings.com',
      'logo': {
        '@type': 'ImageObject',
        'url': 'https://atlantaplumbings.com/logo.png',
        'width': '512',
        'height': '512'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_INFO.phone,
        'contactType': 'customer service',
        'areaServed': 'US-GA',
        'availableLanguage': 'English'
      }
    },
    'speakable': {
      '@type': 'SpeakableSpecification',
      'cssSelector': [
        '.article-headline',
        '.article-summary',
        '.article-key-takeaways'
      ]
    },
    'citation': [
      'International Plumbing Code (IPC) 2024 with Georgia State Amendments (GA Rule 120-3-3)',
      'City of Atlanta Department of Watershed Management Technical Standards',
      'Georgia Environmental Protection Division (EPD) Drinking Water Rules'
    ]
  };
};

export const generateBlogCollectionSchema = (posts: BlogPost[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': 'https://atlantaplumbings.com/blog#collection',
    'name': 'Atlanta Plumbing Authority Blog & Master Plumber Guides',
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
