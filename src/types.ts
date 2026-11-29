export interface BusinessInfo {
  name: string;
  legalName: string;
  tagline: string;
  phone: string;
  formattedPhone: string;
  email: string;
  address: {
    streetAddress: string;
    unit: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    fullAddress: string;
  };
  geo: {
    latitude: number;
    longitude: number;
  };
  licenseNumber: string;
  hours: {
    regular: string;
    emergency: string;
  };
  rating: {
    value: number;
    count: number;
  };
  priceRange: string;
  socials: {
    googleBusiness: string;
    facebook: string;
    yelp: string;
  };
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1Header?: string;
  shortDescription: string;
  category: 'emergency' | 'residential' | 'commercial' | 'maintenance';
  iconName: string;
  estimatedPriceRange: string;
  avgResponseTime: string;
  overview: string;
  fullContent?: {
    overview: string;
    whyUs: string;
  };
  features?: string[];
  commonProblems: string[];
  symptoms: string[];
  causes: string[];
  repairProcess: { step: number; title: string; description: string }[];
  pricingFactors: string[];
  whyChooseUs: string[];
  faqs: { question: string; answer: string }[];
  relatedServiceSlugs: string[];
  imageUrl: string;
  imageAlt?: string;
  repairScenarios?: {
    scenario: string;
    symptoms: string;
    typicalCost2026: string;
    turnaroundTime: string;
    codeCompliance: string;
  }[];
}

export interface NeighborhoodItem {
  id: string;
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1Header?: string;
  zipCodes: string[];
  county: string;
  landmark: string;
  keyLandmarks?: string[];
  intro: string;
  housingTypes: string;
  commonPlumbingIssues: string[];
  localPlumbingChallenges?: string;
  testimonial?: {
    title: string;
    comment: string;
    author: string;
  };
  servicesOffered: string[];
  averageResponseTime: string;
  nearbyNeighborhoods: string[];
  faqs: { question: string; answer: string }[];
  imageUrl: string;
  imageAlt?: string;
  waterInfrastructure?: {
    waterSource: string;
    typicalWaterPressure: string;
    predominantSoil: string;
    predominantPipeAges: string;
    backflowMandates: string;
    buildingCodeStandard: string;
  };
  longTailScenarios?: {
    issue: string;
    neighborhoodContext: string;
    solution: string;
    typicalCost2026: string;
  }[];
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  publishDate: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatarUrl: string;
  };
  excerpt: string;
  contentMarkdown: string;
  quickAnswer?: {
    question: string;
    answer: string;
    estimatedCost?: string;
  };
  faqs: { question: string; answer: string }[];
  relatedPostSlugs: string[];
  relatedServiceSlugs?: string[];
  tags?: string[];
  imageUrl: string;
  imageAlt?: string;
}

export type BlogPostSummary = Omit<BlogPost, 'contentMarkdown' | 'faqs' | 'relatedPostSlugs' | 'relatedServiceSlugs'>;

export interface CustomerReview {
  id: string;
  author: string;
  location: string;
  neighborhoodSlug?: string;
  serviceCategory: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  verified: boolean;
  source: 'Google' | 'Yelp' | 'Direct';
}

export interface EstimateRequest {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  neighborhood: string;
  serviceNeeded: string;
  urgency: 'emergency' | 'today' | 'flexible';
  details: string;
}
