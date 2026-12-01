/** Copy and options for /restaurants. No invented prices as claims; flags gate display. */
import { CLIENT } from './siteFlags';

export const RESTAURANT_FAQ: { q: string; a: string }[] = [
  {
    q: 'Do I have to leave Foodpanda?',
    a: 'No. Most restaurants keep both. New customers can still find you on the aggregator. Your own website and app are for the second, fifth and tenth order, with no DualSync commission.',
  },
  {
    q: 'Who owns the website, app and data?',
    a: 'You do, from day one. Source code, infrastructure, accounts and data are yours.',
  },
  {
    q: 'Is there a per-order commission?',
    a: 'No commission from DualSync. Payment providers charge their own fees on card or wallet payments.',
  },
  {
    q: 'How fast can I go live?',
    a: 'Launch is typically about 3–4 weeks; Growth about 6–10 weeks. These are estimates, confirmed in your quote.',
  },
  {
    q: 'What proof do you have in restaurants?',
    a: `We do not have a restaurant case study yet. We have built PaFood, a 7-module FMCG sales system with offline booking and sync, and ${CLIENT.erp} for ${CLIENT.legal}. You can also walk through a demo store labelled Demo. Our first restaurant case studies are in progress.`,
  },
  {
    q: 'What does DualSync build for restaurants in Pakistan?',
    a: 'Brand identity and menus (Zahid Rahim), 3D food visuals (Sajid Rahim), your own ordering website and app, POS / KDS, and social that brings customers back — one Rawalpindi team, no DualSync per-order commission. Fixed quote after week one.',
  },
  {
    q: 'How do I get a free commission check?',
    a: 'Use the form on dualsyncagency.com/restaurants. It only prefills a WhatsApp message to +92 310 7951063; nothing is saved on DualSync’s server. You can also message that number directly.',
  },
];

export const PACKAGES: {
  name: string;
  forWho: string;
  includes: string[];
  timeline: string;
  oneTime?: string;
  monthly?: string;
}[] = [
  {
    name: 'Launch',
    forWho: 'Single café, bakery or home brand',
    oneTime: 'Starting from PKR 150,000–250,000',
    monthly: 'PKR 10,000–20,000 care',
    includes: [
      'Logo refresh or starter identity (Zahid)',
      'Ordering website on your own domain: menu, cart, cash on delivery, orders to WhatsApp',
      'Google Business Profile setup',
      '6 3D hero renders (Sajid)',
      'Launch kit: 12 posts plus 2 reels (Kiran)',
      'Live in about 3–4 weeks (estimate)',
    ],
    timeline: 'About 3–4 weeks (estimate)',
  },
  {
    name: 'Growth',
    forWho: 'Restaurant, 1–3 branches',
    oneTime: 'Starting from PKR 450,000–800,000',
    monthly: 'PKR 60,000–120,000 including social',
    includes: [
      'Full identity, menu and packaging (Zahid)',
      'Website plus Android and iOS app, admin, loyalty',
      'Branch-wise menus and delivery zones',
      '15 dish renders plus a motion menu (Sajid)',
      '3 months of social and Meta ads management (Kiran)',
      'Live in about 6–10 weeks (estimate)',
    ],
    timeline: 'About 6–10 weeks (estimate)',
  },
  {
    name: 'Empire',
    forWho: 'Chains and retail brands',
    oneTime: 'From PKR 1,500,000, quoted',
    monthly: 'From PKR 150,000',
    includes: [
      'Rebrand and brand guidelines',
      'POS, KDS, inventory, multi-branch reporting',
      'Apps plus a rider app with tracking',
      'WhatsApp AI ordering, built to order',
      '3D campaign and product-launch visuals',
      'Social and ads retainer',
    ],
    timeline: 'Quoted after Week 0',
  },
];

export const BUSINESS_TYPES = ['Restaurant', 'Café', 'Bakery', 'Cloud kitchen', 'Retail brand'] as const;
export const CITIES = ['Rawalpindi', 'Islamabad', 'Lahore', 'Karachi', 'Other'] as const;
export const BRANCHES = ['1', '2-3', '4-10', '10+'] as const;
export const ORDER_VOLUME = ['Under 300', '300-1,000', '1,000-3,000', '3,000+'] as const;
export const AGGREGATORS = ['Yes, on Foodpanda', 'Yes, several apps', 'No'] as const;
export const INTERESTS = [
  'Own ordering website',
  'Website + app',
  'POS',
  'Branding',
  '3D visuals',
  'Social media',
  'Everything',
] as const;

export const WA_NUMBER = '923107951063';
export const WA_DISPLAY = '+92 310 7951063';

export function restaurantsWaHref(text: string) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const COMMISSION_WA = restaurantsWaHref(
  "Hi DualSync, I'd like a free commission check for my restaurant.",
);
