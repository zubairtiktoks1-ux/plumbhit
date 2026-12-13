import { BUSINESS_INFO } from '../data/businessInfo';
import { REVIEWS_DATA } from '../data/reviewsData';
import { SERVICES_DATA } from '../data/servicesData';
import { ServiceItem, NeighborhoodItem, BlogPost } from '../types';

const BASE_URL = 'https://atlantaplumbings.com';

/**
 * WebSite Schema with Sitelinks SearchBox potentialAction
 */
export const generateWebSiteSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    'url': BASE_URL,
    'name': 'Atlanta Plumbing Services',
    'alternateName': ['Atlanta Plumbing', 'Atlanta Plumbing GA'],
    'description': '24/7 emergency local plumbing contractor in Atlanta GA. Water heater repair, hydro-jetting drain cleaning, trenchless CIPP sewer repair & slab leak detection.',
    'publisher': {
      '@id': `${BASE_URL}/#business`
    },
    'copyrightHolder': {
      '@id': `${BASE_URL}/#business`
    },
    'publishingPrinciples': `${BASE_URL}/editorial-standards`,
    'speakable': {
      '@type': 'SpeakableSpecification',
      'cssSelector': ['h1', '.aeo-direct-answer', '.aeo-citation-table']
    },
    'potentialAction': {
      '@type': 'SearchAction',
      'target': {
        '@type': 'EntryPoint',
        'urlTemplate': `${BASE_URL}/blog?q={search_term_string}`
      },
      'query-input': 'required name=search_term_string'
    },
    'inLanguage': 'en-US'
  };
};

/**
 * Master Author Entity with verified Georgia Master Plumber credentials (E-E-A-T)
 */
export const generateAuthorSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BASE_URL}/about#marcus-vance`,
    'name': 'Marcus Vance',
    'jobTitle': 'Master Plumber & Technical Field Director',
    'description': 'Georgia State-Licensed Master Plumber with over 22 years of commercial and residential plumbing engineering experience across Fulton, Cobb, DeKalb, and Gwinnett counties.',
    'image': 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    'sameAs': [
      `${BASE_URL}/about`
    ],
    'hasCredential': [
      {
        '@type': 'EducationalOccupationalCredential',
        'credentialCategory': 'State License',
        'name': 'State of Georgia Master Plumber Class II (Unrestricted)',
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
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'url': BASE_URL
    }
  };
};

/**
 * Enhanced LocalBusiness / PlumbingContractor Schema with strict E-E-A-T signals, reviews & offers
 */
export const generateLocalBusinessSchema = () => {
  const structuredReviews = REVIEWS_DATA.slice(0, 6).map((rev) => ({
    '@type': 'Review',
    'author': {
      '@type': 'Person',
      'name': rev.author
    },
    'datePublished': rev.date,
    'reviewBody': rev.comment,
    'name': rev.title,
    'reviewRating': {
      '@type': 'Rating',
      'ratingValue': rev.rating.toString(),
      'bestRating': '5',
      'worstRating': '1'
    }
  }));

  return {
    '@context': 'https://schema.org',
    '@type': ['Plumber', 'LocalBusiness', 'PlumbingContractor', 'HomeAndConstructionBusiness'],
    '@id': `${BASE_URL}/#business`,
    'name': BUSINESS_INFO.name,
    'alternateName': ['Atlanta Plumbing', 'Atlanta Plumbing GA'],
    'description': "24/7 licensed emergency plumbing contractor in Metro Atlanta GA providing water heater repair, hydro-jetting, drain clearing, trenchless sewer replacement, slab leak detection, and commercial plumbing across Fulton, DeKalb, Cobb, and Gwinnett counties.",
    'url': BASE_URL,
    'telephone': BUSINESS_INFO.phone,
    'email': BUSINESS_INFO.email,
    'paymentAccepted': 'Cash, Credit Card, Debit Card, Check, Financing',
    'publishingPrinciples': `${BASE_URL}/editorial-standards`,
    'correctionsPolicy': `${BASE_URL}/editorial-standards#corrections`,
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
    'image': [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80'
    ],
    'logo': {
      '@type': 'ImageObject',
      'url': `${BASE_URL}/logo.png`,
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
    'contactPoint': [
      {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_INFO.phone,
        'contactType': 'emergency',
        'areaServed': ['US-GA', 'Atlanta Metropolitan Area'],
        'availableLanguage': ['en'],
        'hoursAvailable': {
          '@type': 'OpeningHoursSpecification',
          'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          'opens': '00:00',
          'closes': '23:59'
        }
      },
      {
        '@type': 'ContactPoint',
        'telephone': BUSINESS_INFO.phone,
        'contactType': 'customer service',
        'areaServed': ['US-GA'],
        'availableLanguage': ['en']
      }
    ],
    'hasCredential': [
      {
        '@type': 'EducationalOccupationalCredential',
        'credentialCategory': 'State Professional Contractor License',
        'name': 'Georgia Master Plumber License',
        'recognizedBy': {
          '@type': 'Organization',
          'name': 'State of Georgia Construction Industry Licensing Board'
        }
      }
    ],
    'founder': {
      '@type': 'Person',
      '@id': `${BASE_URL}/about#marcus-vance`,
      'name': 'Marcus Vance',
      'jobTitle': 'Master Plumber'
    },
    'aggregateRating': {
      '@type': 'AggregateRating',
      'ratingValue': BUSINESS_INFO.rating.value.toString(),
      'reviewCount': BUSINESS_INFO.rating.count.toString(),
      'bestRating': '5',
      'worstRating': '1'
    },
    'review': structuredReviews,
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59'
      }
    ],
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
      { '@type': 'City', 'name': 'Buckhead' },
      { '@type': 'City', 'name': 'Midtown Atlanta' },
      { '@type': 'City', 'name': 'Virginia-Highland' },
      { '@type': 'City', 'name': 'Old Fourth Ward' },
      { '@type': 'City', 'name': 'Inman Park' },
      { '@type': 'City', 'name': 'Decatur' },
      { '@type': 'City', 'name': 'Sandy Springs' },
      { '@type': 'City', 'name': 'Alpharetta' },
      { '@type': 'City', 'name': 'Roswell' },
      { '@type': 'City', 'name': 'Marietta' },
      { '@type': 'City', 'name': 'East Cobb' },
      { '@type': 'City', 'name': 'Smyrna' },
      { '@type': 'City', 'name': 'Dunwoody' },
      { '@type': 'City', 'name': 'Brookhaven' },
      { '@type': 'City', 'name': 'Johns Creek' },
      { '@type': 'City', 'name': 'Peachtree Corners' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' },
      { '@type': 'AdministrativeArea', 'name': 'Gwinnett County' }
    ],
    'potentialAction': [
      {
        '@type': 'ReserveAction',
        'target': {
          '@type': 'EntryPoint',
          'urlTemplate': `${BASE_URL}/quote`,
          'inLanguage': 'en-US',
          'actionPlatform': [
            'http://schema.org/DesktopWebPlatform',
            'http://schema.org/MobileWebPlatform'
          ]
        },
        'result': {
          '@type': 'Reservation',
          'name': 'Plumbing Service Appointment / On-Site Estimate'
        }
      },
      {
        '@type': 'CommunicateAction',
        'target': `tel:${BUSINESS_INFO.formattedPhone}`,
        'name': 'Call 24/7 Emergency Dispatch'
      }
    ],
    'hasOfferCatalog': {
      '@id': `${BASE_URL}/services#service-catalog`
    },
    'sameAs': [
      BUSINESS_INFO.socials.googleBusiness,
      BUSINESS_INFO.socials.facebook,
      BUSINESS_INFO.socials.yelp
    ]
  };
};

/**
 * Standalone Service & OfferCatalog Schema covering all 19 Metro Atlanta plumbing services
 */
export const generateServiceCatalogSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/services#service-catalog`,
    'name': 'Atlanta Plumbing Services — Residential & Commercial Master Plumbing Catalog',
    'serviceType': 'Plumbing Services',
    'description': 'Complete 19-service residential and commercial plumbing catalog across Metro Atlanta (Fulton, DeKalb, Cobb, Gwinnett) with 24/7 licensed local dispatch.',
    'url': `${BASE_URL}/services`,
    'provider': {
      '@id': `${BASE_URL}/#business`
    },
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' },
      { '@type': 'AdministrativeArea', 'name': 'Gwinnett County' }
    ],
    'hasOfferCatalog': {
      '@type': 'OfferCatalog',
      'name': 'Metro Atlanta Plumbing Services Directory',
      'numberOfItems': SERVICES_DATA.length,
      'itemListElement': SERVICES_DATA.map((srv, idx) => ({
        '@type': 'Offer',
        'position': idx + 1,
        'availability': 'https://schema.org/InStock',
        'itemOffered': {
          '@type': 'Service',
          '@id': `${BASE_URL}/service/${srv.slug}#service`,
          'name': srv.title,
          'url': `${BASE_URL}/service/${srv.slug}`,
          'description': srv.shortDescription
        }
      }))
    }
  };
};

/**
 * Dedicated Service Schema for /plumber-atlanta-open-now landing page
 */
export const generateOpenNowServiceSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/plumber-atlanta-open-now#service`,
    'name': 'Plumber Atlanta Open Now — 24-Hour & After-Hours Local Plumbing Dispatch',
    'serviceType': '24-Hour & After-Hours Emergency Plumbing Dispatch',
    'description':
      'Live local dispatch desk for homeowners searching for a plumber in Atlanta open now. Connect with licensed plumbers for burst pipes, active leaks, clogged drains, running/overflowing toilets, water heater faults, and main sewer backups across Metro Atlanta.',
    'url': `${BASE_URL}/plumber-atlanta-open-now`,
    'image': [
      'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80'
    ],
    'provider': {
      '@id': `${BASE_URL}/#business`
    },
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' },
      { '@type': 'AdministrativeArea', 'name': 'Gwinnett County' }
    ],
    'hoursAvailable': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      'opens': '00:00',
      'closes': '23:59'
    },
    'speakable': {
      '@type': 'SpeakableSpecification',
      'cssSelector': ['h1', '.aeo-direct-answer', '.service-quick-facts']
    },
    'termsOfService': `${BASE_URL}/terms`
  };
};

/**
 * Enhanced Service Schema with Provider, Offer, and Audience Details
 */
export const generateServiceSchema = (service: ServiceItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${BASE_URL}/service/${service.slug}#service`,
    'name': service.title,
    'serviceType': service.category || 'Plumbing Service',
    'description': service.metaDescription,
    'image': [
      service.imageUrl || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80'
    ],
    'provider': {
      '@type': ['Plumber', 'LocalBusiness', 'PlumbingContractor'],
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'telephone': BUSINESS_INFO.phone,
      'url': BASE_URL,
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': BUSINESS_INFO.address.streetAddress,
        'addressLocality': BUSINESS_INFO.address.locality,
        'addressRegion': BUSINESS_INFO.address.region,
        'postalCode': BUSINESS_INFO.address.postalCode,
        'addressCountry': BUSINESS_INFO.address.country
      }
    },
    'audience': {
      '@type': 'Audience',
      'audienceType': 'Residential & Commercial Property Owners in Metro Atlanta'
    },
    'areaServed': [
      { '@type': 'City', 'name': 'Atlanta', 'sameAs': 'https://en.wikipedia.org/wiki/Atlanta' },
      { '@type': 'AdministrativeArea', 'name': 'Fulton County' },
      { '@type': 'AdministrativeArea', 'name': 'DeKalb County' },
      { '@type': 'AdministrativeArea', 'name': 'Cobb County' },
      { '@type': 'AdministrativeArea', 'name': 'Gwinnett County' }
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
    'speakable': {
      '@type': 'SpeakableSpecification',
      'cssSelector': [
        'h1',
        '.service-overview',
        '.aeo-direct-answer',
        '.service-quick-facts'
      ]
    },
    'citation': [
      'International Plumbing Code (IPC) 2024 with Georgia State Amendments (GA Rule 120-3-3)',
      'City of Atlanta Department of Watershed Management Technical Standards'
    ],
    'termsOfService': `${BASE_URL}/terms`
  };
};

const getHowToEquipmentForService = (slug: string) => {
  if (slug.includes('gas-line')) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'Electronic Combustible Gas Sniffer' },
        { '@type': 'HowToTool', 'name': 'Calibrated Digital Gas Manometer' },
        { '@type': 'HowToTool', 'name': 'Pipe Threader & Torque Wrench Set' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': 'Schedule 40 Black Iron & Bonded CSST Gas Piping' },
        { '@type': 'HowToSupply', 'name': 'IFGC Drip-Leg Sediment Traps & Brass Shutoff Cocks' },
        { '@type': 'HowToSupply', 'name': 'Yellow Gas-Rated PTFE Tape & Pipe Sealant' }
      ]
    };
  }
  if (slug.includes('drain') || slug.includes('sewer')) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'High-Definition 512Hz Sewer Camera & Sonde Locator' },
        { '@type': 'HowToTool', 'name': '4,000 PSI Commercial Hydro-Jetting Machine' },
        { '@type': 'HowToTool', 'name': 'Motorized Sewer Cable Auger' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': 'Schedule 40 PVC & Two-Way Cleanout Tees' },
        { '@type': 'HowToSupply', 'name': 'ASTM F1216 CIPP Structural Epoxy Liner / HDPE Pipe' },
        { '@type': 'HowToSupply', 'name': 'Shielded Neoprene Transition Couplings' }
      ]
    };
  }
  if (slug.includes('water-heater') || slug.includes('tankless')) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'Digital Gas Manometer & Combustion Analyzer' },
        { '@type': 'HowToTool', 'name': 'Submersible Descaling Pump & Flush Kit' },
        { '@type': 'HowToTool', 'name': 'Calibrated Water & Schrader Bladder Pressure Gauges' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': '2024 IPC 607.3 Thermal Expansion Tank' },
        { '@type': 'HowToSupply', 'name': 'Lead-Free Brass Service Isolation Valves & PRV' },
        { '@type': 'HowToSupply', 'name': 'Type-L Copper Connectors, Drain Pan & Sediment Trap' }
      ]
    };
  }
  if (slug.includes('leak') || slug.includes('pipe') || slug.includes('repip')) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'Electronic Acoustic Leak Detector' },
        { '@type': 'HowToTool', 'name': 'FLIR Thermal Imaging Camera' },
        { '@type': 'HowToTool', 'name': 'Uponor ProPEX Expansion Tool & Pressure Gauge' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': 'Uponor PEX-a ASTM F1960 Expansion Tubing' },
        { '@type': 'HowToSupply', 'name': 'Type-L Copper Pipe & ProPress Couplings' },
        { '@type': 'HowToSupply', 'name': 'Lead-Free Quarter-Turn Brass Ball Valves' }
      ]
    };
  }
  if (
    slug.includes('faucet') ||
    slug.includes('toilet') ||
    slug.includes('disposal') ||
    slug.includes('bathroom') ||
    slug.includes('kitchen')
  ) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'Basin & Cartridge Puller Wrench Set' },
        { '@type': 'HowToTool', 'name': 'Calibrated Static Water Pressure Gauge' },
        { '@type': 'HowToTool', 'name': 'Closet Flange Alignment & Torque Level' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': 'OEM Ceramic Cartridges & Chloramine-Resistant Silicone Seals' },
        { '@type': 'HowToSupply', 'name': 'Braided Stainless Steel Supply Lines & Brass Angle Stops' },
        { '@type': 'HowToSupply', 'name': 'Heavy-Duty Flange Ring & Stainless Closet Bolts' }
      ]
    };
  }
  if (slug.includes('sump') || slug.includes('commercial')) {
    return {
      tool: [
        { '@type': 'HowToTool', 'name': 'Differential Backflow Gauge & Amperage Load Tester' },
        { '@type': 'HowToTool', 'name': '4,000 PSI Commercial Hydro-Jetter & HD Video Scope' },
        { '@type': 'HowToTool', 'name': 'Calibrated Pressure & Flow Verification Meter' }
      ],
      supply: [
        { '@type': 'HowToSupply', 'name': 'Cast-Iron Submersible Pump & Silent Spring Check Valve' },
        { '@type': 'HowToSupply', 'name': 'Sealed Marine AGM Backup Battery & Brass Fittings' },
        { '@type': 'HowToSupply', 'name': 'NSF Commercial-Grade Pipe & Mixing Valve Seals' }
      ]
    };
  }
  return {
    tool: [
      { '@type': 'HowToTool', 'name': 'Calibrated Static Water Pressure Gauge' },
      { '@type': 'HowToTool', 'name': 'Electronic Acoustic Leak Detector' },
      { '@type': 'HowToTool', 'name': 'High-Definition Plumbing Inspection Camera' }
    ],
    supply: [
      { '@type': 'HowToSupply', 'name': 'Uponor PEX-a Expansion Tubing & Copper Fittings' },
      { '@type': 'HowToSupply', 'name': 'Lead-Free Brass Ball Valves & PRV Regulators' },
      { '@type': 'HowToSupply', 'name': 'Certified NSF Plumbing Sealants' }
    ]
  };
};

/**
 * HowTo schema dynamically generated from service repairProcess
 */
export const generateServiceHowToSchema = (service: ServiceItem) => {
  if (!service.repairProcess || service.repairProcess.length === 0) return null;
  const equipment = getHowToEquipmentForService(service.slug);

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${BASE_URL}/service/${service.slug}#howto`,
    'name': `How Professional ${service.title.replace(' Atlanta GA', '')} Is Performed`,
    'description': `Step-by-step master plumber repair and diagnostic protocol for ${service.title} in Atlanta GA according to Georgia State Plumbing Code standards.`,
    'totalTime': service.avgResponseTime ? 'PT1H' : 'PT45M',
    'tool': equipment.tool,
    'supply': equipment.supply,
    'step': service.repairProcess.map((proc, index) => ({
      '@type': 'HowToStep',
      'position': proc.step || index + 1,
      'name': proc.title,
      'text': proc.description
    }))
  };
};

/**
 * Location schema for Atlanta neighborhoods
 */
export const generateLocationSchema = (neighborhood: NeighborhoodItem) => {
  return {
    '@context': 'https://schema.org',
    '@type': ['Plumber', 'LocalBusiness', 'PlumbingContractor'],
    '@id': `${BASE_URL}/locations/${neighborhood.slug}#local-service`,
    'name': `${BUSINESS_INFO.name} - ${neighborhood.name}`,
    'description': neighborhood.metaDescription || `Local emergency plumber servicing ${neighborhood.name}, GA in ${neighborhood.county}. Fast ${neighborhood.averageResponseTime} dispatch by Georgia State-Licensed Master Plumbers.`,
    'url': `${BASE_URL}/locations/${neighborhood.slug}`,
    'telephone': BUSINESS_INFO.phone,
    'email': BUSINESS_INFO.email,
    'image': [
      neighborhood.imageUrl || 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80'
    ],
    'parentOrganization': {
      '@id': `${BASE_URL}/#business`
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
    'areaServed': [
      {
        '@type': 'City',
        'name': `${neighborhood.name}, GA`
      },
      {
        '@type': 'AdministrativeArea',
        'name': neighborhood.county
      },
      ...(neighborhood.zipCodes || []).map((zip) => ({
        '@type': 'PostalAddress',
        'postalCode': zip,
        'addressLocality': neighborhood.name,
        'addressRegion': 'GA',
        'addressCountry': 'US'
      }))
    ],
    'openingHoursSpecification': [
      {
        '@type': 'OpeningHoursSpecification',
        'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        'opens': '00:00',
        'closes': '23:59'
      }
    ],
    'speakable': {
      '@type': 'SpeakableSpecification',
      'cssSelector': [
        'h1',
        '.location-intro',
        '.location-aeo-answer',
        '.aeo-direct-answer',
        '.location-water-infrastructure'
      ]
    },
    'citation': [
      'International Plumbing Code (IPC) 2024 with Georgia State Amendments (GA Rule 120-3-3)',
      neighborhood.waterInfrastructure?.buildingCodeStandard ||
        'City of Atlanta Department of Watershed Management Technical Standards'
    ]
  };
};

/**
 * HowTo Schema for Step-by-Step Diagnostic & Actionable Maintenance Guides
 */
export interface HowToStepData {
  name: string;
  description: string;
  totalTime?: string;
  tools?: string[];
  supplies?: string[];
  steps: {
    name: string;
    text: string;
    url?: string;
    image?: string;
  }[];
}

export const generateHowToSchema = (data: HowToStepData) => {
  if (!data || !data.steps || data.steps.length === 0) return null;

  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    'name': data.name,
    'description': data.description,
    'totalTime': data.totalTime || 'PT20M',
    ...(data.tools && data.tools.length > 0 ? {
      'tool': data.tools.map((t) => ({ '@type': 'HowToTool', 'name': t }))
    } : {}),
    ...(data.supplies && data.supplies.length > 0 ? {
      'supply': data.supplies.map((s) => ({ '@type': 'HowToSupply', 'name': s }))
    } : {}),
    'step': data.steps.map((step, idx) => ({
      '@type': 'HowToStep',
      'position': idx + 1,
      'name': step.name,
      'text': step.text,
      ...(step.url ? { 'url': step.url } : {}),
      ...(step.image ? { 'image': step.image } : {})
    }))
  };
};

/**
 * Automatically extracts HowTo schema from Markdown if structured step headers exist
 */
export const extractHowToFromMarkdown = (post: BlogPost): object | null => {
  if (!post.contentMarkdown) return null;
  const lines = post.contentMarkdown.split('\n');
  const steps: { name: string; text: string }[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (line.match(/^###\s+(Step\s+\d+|Phase\s+\d+|\d+\.)/i)) {
      const stepName = line.replace(/^###\s+/, '').trim();
      let stepText = '';
      for (let j = i + 1; j < lines.length; j++) {
        const nextLine = lines[j].trim();
        if (nextLine.startsWith('##') || nextLine.startsWith('###')) break;
        if (nextLine.length > 0 && !nextLine.startsWith('![')) {
          stepText += (stepText ? ' ' : '') + nextLine.replace(/\*\*/g, '');
        }
      }
      if (stepText.length > 10) {
        steps.push({ name: stepName, text: stepText.slice(0, 350) });
      }
    }
  }

  // Also parse ordered step lists inside "Step-by-Step" / "Procedure" / "Checklist" / "Protocol" H2 sections
  if (steps.length < 3) {
    let inStepSection = false;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (line.startsWith('## ')) {
        inStepSection = /step-by-step|procedure|protocol|emergency steps|how to|checklist/i.test(line);
        continue;
      }
      if (line.startsWith('---')) {
        inStepSection = false;
        continue;
      }
      if (inStepSection) {
        const match = line.match(/^\d+\.\s+\*\*([^*]+?)(?::)?\*\*:?\s*(.+)$/);
        if (match) {
          const stepName = match[1].replace(/:$/, '').trim();
          const stepText = match[2].replace(/\*\*/g, '').trim();
          if (stepName.length > 3 && stepText.length > 15) {
            steps.push({ name: stepName, text: stepText.slice(0, 350) });
          }
        }
      }
    }
  }

  if (steps.length >= 3) {
    return generateHowToSchema({
      name: `How to ${post.title.replace(/^(How to|How|Guide to)\s+/i, '')}`,
      description: post.metaDescription,
      totalTime: 'PT30M',
      steps: steps.slice(0, 10).map((s) => ({ name: s.name, text: s.text }))
    });
  }
  return null;
};

export const generateFAQSchema = (
  faqs: { question: string; answer: string }[],
  pageUrl?: string
) => {
  if (!faqs || faqs.length === 0) return null;
  const resolvedUrl = pageUrl || BASE_URL;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${resolvedUrl}#faq`,
    'url': resolvedUrl,
    'inLanguage': 'en-US',
    'isAccessibleForFree': true,
    'publisher': {
      '@id': `${BASE_URL}/#business`
    },
    'author': {
      '@id': `${BASE_URL}/about#marcus-vance`
    },
    'mainEntity': faqs.map((faq) => ({
      '@type': 'Question',
      'name': faq.question.trim(),
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer.trim(),
        'author': {
          '@id': `${BASE_URL}/about#marcus-vance`
        }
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
 * Deep E-E-A-T Article Schema with Author Person, Reviewer Person, Speakable & Citation references
 */
export const generateArticleSchema = (post: BlogPost) => {
  const wordCount = post.contentMarkdown
    ? post.contentMarkdown
        .replace(/[#>*|`_-]/g, ' ')
        .trim()
        .split(/\s+/)
        .filter(Boolean).length
    : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': ['Article', 'BlogPosting'],
    '@id': `${BASE_URL}/blog/${post.slug}#article`,
    'mainEntityOfPage': {
      '@type': 'WebPage',
      '@id': `${BASE_URL}/blog/${post.slug}`
    },
    'headline': post.title,
    'description': post.metaDescription,
    ...(wordCount ? { 'wordCount': wordCount } : {}),
    'image': {
      '@type': 'ImageObject',
      'url': post.imageUrl,
      'caption': post.imageAlt || post.title
    },
    'datePublished': `${post.publishDate}T08:00:00-05:00`,
    'dateModified': `${post.publishDate}T08:00:00-05:00`,
    'articleSection': post.category,
    'inLanguage': 'en-US',
    'isAccessibleForFree': true,
    'publishingPrinciples': `${BASE_URL}/editorial-standards`,
    'correctionsPolicy': `${BASE_URL}/editorial-standards#corrections`,
    'about': [
      {
        '@type': 'Thing',
        'name': post.category
      },
      {
        '@type': 'City',
        'name': 'Atlanta, Georgia',
        'sameAs': 'https://en.wikipedia.org/wiki/Atlanta'
      }
    ],
    'mentions': [
      {
        '@type': 'Legislation',
        'name': 'International Plumbing Code (IPC) 2024 with Georgia Amendments (Rule 120-3-3)'
      }
    ],
    'author': {
      '@type': 'Person',
      '@id': `${BASE_URL}/about#marcus-vance`,
      'name': post.author.name,
      'jobTitle': post.author.role,
      'image': post.author.avatarUrl,
      'url': `${BASE_URL}/about#marcus-vance`,
      'description': 'Georgia State-Licensed Master Plumber with 22+ years field experience in Metro Atlanta plumbing repairs.',
      'hasCredential': {
        '@type': 'EducationalOccupationalCredential',
        'credentialCategory': 'State License',
        'name': 'State of Georgia Master Plumber Class II (Unrestricted)'
      },
      'worksFor': {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#business`,
        'name': BUSINESS_INFO.name,
        'url': BASE_URL
      }
    },
    'reviewedBy': {
      '@type': 'Person',
      '@id': `${BASE_URL}/editorial-standards#david-sterling`,
      'name': 'David Sterling',
      'jobTitle': 'Senior Plumbing Code Compliance Inspector',
      'url': `${BASE_URL}/editorial-standards`,
      'description': 'Georgia Certified Journeyman Plumber and Quality Assurance Inspector specializing in 2024 International Plumbing Code (IPC) and Georgia State Building Standards compliance.',
      'worksFor': {
        '@type': 'Organization',
        '@id': `${BASE_URL}/#business`,
        'name': BUSINESS_INFO.name,
        'url': BASE_URL
      }
    },
    'publisher': {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'url': BASE_URL,
      'logo': {
        '@type': 'ImageObject',
        'url': `${BASE_URL}/logo.png`,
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
        '.aeo-direct-answer',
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

export const generateBlogCollectionSchema = (
  posts: Pick<BlogPost, 'slug' | 'title'>[],
  pageUrl = `${BASE_URL}/blog`,
  page = 1
) => {
  const scopedPosts = posts.slice(0, 24);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${pageUrl}#collection`,
    'name': page > 1 ? `Atlanta Plumbing Guides & Code Manuals — Page ${page}` : 'Atlanta Plumbing Authority Blog & Master Plumber Guides',
    'description': 'Expert plumbing guides, Georgia plumbing code references, maintenance tips, and emergency troubleshooting for Atlanta GA homeowners.',
    'url': pageUrl,
    'publisher': {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'logo': {
        '@type': 'ImageObject',
        'url': `${BASE_URL}/logo.png`
      }
    },
    'mainEntity': {
      '@type': 'ItemList',
      'numberOfItems': scopedPosts.length,
      'itemListElement': scopedPosts.map((post, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'url': `${BASE_URL}/blog/${post.slug}`,
        'name': post.title
      }))
    }
  };
};

export const generateCollectionPageSchema = (name: string, description: string, url: string, items: { name: string; url: string }[]) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    'name': name,
    'description': description,
    'url': url,
    'publisher': {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'logo': {
        '@type': 'ImageObject',
        'url': `${BASE_URL}/logo.png`
      }
    },
    'mainEntity': {
      '@type': 'ItemList',
      'itemListElement': items.map((item, idx) => ({
        '@type': 'ListItem',
        'position': idx + 1,
        'url': item.url,
        'name': item.name
      }))
    }
  };
};

export const generateWebPageSchema = (name: string, description: string, url: string) => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    'name': name,
    'description': description,
    'url': url,
    'isPartOf': {
      '@id': `${BASE_URL}/#website`
    },
    'about': {
      '@id': `${BASE_URL}/#business`
    },
    'inLanguage': 'en-US'
  };
};

/**
 * WebApplication Schema for Interactive Diagnostics Tool
 */
export const generateWebApplicationSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${BASE_URL}/diagnostics#app`,
    'name': 'Atlanta Plumbing Interactive Diagnostic Tool',
    'url': `${BASE_URL}/diagnostics`,
    'applicationCategory': 'UtilitiesApplication',
    'operatingSystem': 'All',
    'browserRequirements': 'Requires JavaScript. Requires HTML5.',
    'description': 'Interactive diagnostic software tool for identifying plumbing malfunctions, root causes, and Georgia Plumbing Code rules in Atlanta GA.',
    'inLanguage': 'en-US',
    'featureList': [
      'Instant symptom diagnosis for water heaters, PRV valves, drains, and slab leaks',
      'Georgia Plumbing Code (IPC) compliance requirement identification',
      '2026 repair scope and safety shutoff action breakdown',
      'Immediate 24/7 Atlanta emergency plumber dispatch connection'
    ],
    'creator': {
      '@type': 'Organization',
      '@id': `${BASE_URL}/#business`,
      'name': BUSINESS_INFO.name,
      'url': BASE_URL
    }
  };
};

/**
 * ContactPage Schema with structured headquarters and emergency dispatch desk
 */
export const generateContactPageSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${BASE_URL}/contact#contactpage`,
    'name': 'Contact Atlanta Plumbing & 24/7 Dispatch Desk',
    'description': 'Contact Atlanta Plumbing headquarters in Old Fourth Ward, Atlanta GA. 24/7 emergency dispatch line: (877) 549-0728.',
    'url': `${BASE_URL}/contact`,
    'mainEntity': {
      '@id': `${BASE_URL}/#business`
    },
    'inLanguage': 'en-US'
  };
};

/**
 * AboutPage Schema with founder entity and technical credentials
 */
export const generateAboutPageSchema = () => {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${BASE_URL}/about#aboutpage`,
    'name': 'About Atlanta Plumbing & Master Plumber Leadership',
    'description': 'Learn about Atlanta Plumbing Services, Georgia State-Licensed Master Plumber Marcus Vance, and our 22+ years of licensed emergency plumbing service across Metro Atlanta.',
    'url': `${BASE_URL}/about`,
    'mainEntity': {
      '@id': `${BASE_URL}/#business`
    },
    'inLanguage': 'en-US'
  };
};

