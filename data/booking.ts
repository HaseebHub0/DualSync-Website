/**
 * Week 0 booking links. Set VITE_BOOKING_URL (Cal.com / Calendly) in Netlify
 * for UK, US, UAE, Canada and Australia. Pakistan uses WhatsApp.
 */
export const WEEK0_WA =
  'https://wa.me/923107951063?text=' +
  encodeURIComponent(
    'Hi DualSync, I want a free Week 0 call. I am in Pakistan. Here is what is breaking: ',
  );

/** External calendar for international Week 0. Empty until VITE_BOOKING_URL is set. */
export const WEEK0_CALENDAR_URL = (
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_BOOKING_URL
    ? String(import.meta.env.VITE_BOOKING_URL).trim()
    : ''
);

export const WEEK0_EMAIL =
  'mailto:contact@dualsyncagency.com?subject=' +
  encodeURIComponent('Week 0 call — UK / US / UAE / Canada / Australia') +
  '&body=' +
  encodeURIComponent(
    'Hi DualSync,\n\nI would like to book a free Week 0 call.\nCountry / timezone:\nWhat is breaking:\n\n',
  );

export const INTL_REGIONS = ['UK', 'US', 'UAE', 'Canada', 'Australia'] as const;
