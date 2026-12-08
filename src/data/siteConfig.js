import { brandLogo } from '@/utils/brandAssets';

/**
 * Central configurable brand & business settings for T TONIC.
 * Verified on-pack details are populated below; social links & shipping rates remain configurable.
 */
export const siteConfig = {
  brand: {
    name: 'T TONIC',
    tagline: 'Chai ka Asli Tonic!',
    coFounder: 'Muskan Sugandh',
    manufacturer: 'Archana Foods',
    location: 'Somajiguda, Hyderabad, India',
    heritage: 'Three-Generation Family Recipe',
    logoSrc: brandLogo,
  },
  contact: {
    phone: '+91 7075061277',
    email: 'ttonic2026@gmail.com',
    whatsappNumber: '917075061277',
    address: 'Archana Foods, Somajiguda, Hyderabad, India',
    businessHours: '',
  },
  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
  },
  commerce: {
    currency: 'INR',
    currencySymbol: '₹',
    shippingFee: null,
    freeShippingThreshold: null,
  },
};
