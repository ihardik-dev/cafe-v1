/**
 * Site configuration and brand constants.
 * As defined in AGENT_CONTEXT section 0.
 * Components must import from this configuration and never hardcode these values.
 */

export interface SiteConfig {
  brandName: string;
  heroQuote: string;
  address: string;
  openingHoursIST: string;
  phone: string;
  email: string;
  googleMapsUrl: string;
  socialLinks: {
    instagram: string;
    facebook?: string;
    twitter?: string;
  };
}

export const siteConfig: SiteConfig = {
  brandName: 'Butter & Crumb',
  heroQuote: 'Baked fresh every morning. Worth saving room for.',
  address: '42 Maplewood Lane, Indiranagar, Bengaluru 560038',
  openingHoursIST: 'Mon–Sun, 8:00 AM – 11:00 PM',
  phone: '+91 89508 39323',
  email: 'hardikmakkar.dev@gmail.com',
  googleMapsUrl: 'https://maps.google.com/?q=Indiranagar+Bengaluru',
  socialLinks: {
    instagram: 'https://instagram.com/butterandcrumb.cafe',
  },
};
