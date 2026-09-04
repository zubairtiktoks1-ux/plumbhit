import { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Atlanta Plumbing',
  legalName: 'Atlanta Plumbing Company LLC',
  tagline: "Metro Atlanta 24/7 Emergency Plumbing Services & Certified Local Dispatch",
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
  licenseNumber: 'GA Master Plumbing License #MP209418',
  hours: {
    regular: 'Monday - Sunday: 7:00 AM - 9:00 PM',
    emergency: '24 Hours / 7 Days a Week (365 Days)'
  },
  rating: {
    value: 4.9,
    count: 582
  },
  priceRange: '$$',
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
    title: 'Upfront Flat-Rate Pricing',
    description: 'No hidden fees or surprises. We quote the exact price before starting any work.',
    icon: 'DollarSign'
  },
  {
    title: '24/7 Metro Atlanta Emergency Dispatch',
    description: 'Our licensed local plumbers dispatch in fully stocked diagnostic vehicles across Fulton, DeKalb, Cobb & Gwinnett within 25-35 minutes.',
    icon: 'Clock'
  },
  {
    title: '100% Workmanship Guarantee',
    description: 'If you are not satisfied with our repair or installation, our certified technicians will return and resolve it immediately.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Licensed & Fully Insured',
    description: 'State-certified master plumbers with up to $2M comprehensive liability coverage in Georgia.',
    icon: 'Award'
  }
];
