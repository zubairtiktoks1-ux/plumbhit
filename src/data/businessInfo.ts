import { BusinessInfo } from '../types';

export const BUSINESS_INFO: BusinessInfo = {
  name: 'Atlanta Plumbing',
  legalName: 'Atlanta Plumbing Company LLC',
  tagline: "Atlanta's #1 Rated Local 24/7 Emergency Plumbers",
  phone: '(770) 505-8573',
  formattedPhone: '7705058573',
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
    title: '24/7 Emergency Dispatch',
    description: 'Our licensed Atlanta plumbers arrive in fully stocked trucks within 30-45 minutes.',
    icon: 'Clock'
  },
  {
    title: '100% Workmanship Guarantee',
    description: 'If you are not satisfied with our repair or installation, we will return and fix it free.',
    icon: 'ShieldCheck'
  },
  {
    title: 'Licensed & Fully Insured',
    description: 'State of Georgia Master Plumber License #MP209418 with $2M liability coverage.',
    icon: 'Award'
  }
];
