export const siteConfig = {
  brandName: 'Kiln & Crema',
  storyIntro: 'Kiln & Crema takes its name from two things made with heat: the clay cup and the coffee inside it. We imagined a neighbourhood espresso bar where both get the same attention.',
  address: import.meta.env.VITE_CAFE_ADDRESS || '',
  openingHours: import.meta.env.VITE_CAFE_HOURS || '',
  phone: import.meta.env.VITE_CAFE_PHONE || '',
  email: import.meta.env.VITE_CAFE_EMAIL || '',
  googleMapsUrl: import.meta.env.VITE_CAFE_MAPS_URL || '',
};
