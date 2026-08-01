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
    'name': service.title,
    'description': service.metaDescription,
    'provider': {
      '@type': 'PlumbingContractor',
      'name': BUSINESS_INFO.name,
      'telephone': BUSINESS_INFO.phone,
      'url': 'https://atlantaplumbings.com'
    },
    'areaServed': {
      '@type': 'City',
      'name': 'Atlanta'
    },
    'offers': {
      '@type': 'Offer',
      'availability': 'https://schema.org/InStock',
      'priceCurrency': 'USD'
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
    'headline': post.title,
    'description': post.metaDescription,
    'image': post.imageUrl,
    'datePublished': post.publishDate,
    'author': {
      '@type': 'Person',
      'name': post.author.name,
      'jobTitle': post.author.role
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
