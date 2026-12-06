import { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Atlanta Plumbing Services',
  legalName: 'Atlanta Plumbing Company LLC',
  tagline: 'Metro Atlanta 24/7 Emergency Plumbing Services & Licensed Local Dispatch',
  phone: '(877) 549-0728',
  formattedPhone: '8775490728',
  email: 'service@atlantaplumbings.com',
  address: {
    streetAddress: '701 John Wesley Dobbs Ave NE Unit W',
    unit: 'Unit W',
    locality: 'Atlanta',
    region: 'GA',
    postalCode: '30312',
    country: 'US',
    fullAddress: '701 John Wesley Dobbs Ave NE Unit W, Atlanta, GA 30312, United States'
  },
  geo: {
    latitude: 33.7570,
    longitude: -84.3725
  },
  licensingStatus: 'Georgia State-Licensed Master Plumbers',
  hours: {
    regular: 'Monday - Sunday: 7:00 AM - 9:00 PM',
    emergency: '24 Hours / 7 Days a Week (365 Days)'
  },
  rating: {
    value: 4.9,
    count: 582
  },
  socials: {
    googleBusiness: 'https://maps.google.com/?cid=atlanta-plumbing-official',
    facebook: 'https://facebook.com/AtlantaPlumbingGA',
    yelp: 'https://yelp.com/biz/atlanta-plumbing-atlanta'
  }
};

export const POPULAR_ZIP_CODES = [
  '30303', '30308', '30309', '30305', '30306', '30307', '30312', '30330', 
  '30318', '30327', '30342', '30319', '30030', '30338', '30004', '30009',
  '30075', '30060', '30080', '30344', '30337', '30092', '30002', '30310'
];

export const SERVICE_GUARANTEES = [
  {
    title: 'Clear Written Estimates',
    description: 'Every job begins with an on-site diagnostic evaluation and a clear, itemized written scope of work before repairs start.',
    icon: 'FileText'
  },
  {
    title: '24/7 Metro Atlanta Dispatch',
    description: 'Our Atlanta-based dispatch network coordinates licensed local plumbers across Fulton, DeKalb, Cobb & Gwinnett within 25–35 minutes.',
    icon: 'Clock'
  },
  {
    title: 'Written Workmanship Warranty',
    description: 'All authorized repairs and installations carry an itemized written parts-and-labor warranty issued on your work order.',
    icon: 'ShieldCheck'
  },
  {
    title: 'State-Licensed & Insured',
    description: 'Overseen by Georgia State-Licensed Master Plumbers with full commercial liability coverage and municipal code compliance.',
    icon: 'Award'
  }
];
