/**
 * Public team roster for About, restaurants ecosystem, and social buttons.
 * Only include LinkedIn / Behance URLs we have verified — never invent profiles.
 */

export type TeamLinks = {
  linkedin?: string;
  behance?: string;
};

export type TeamMember = {
  id: string;
  name: string;
  shortName: string;
  monogram: string;
  role: string;
  /** One short line; no invented years or client lists. */
  blurb?: string;
  links: TeamLinks;
};

export const TEAM = {
  haseeb: {
    id: 'haseeb',
    name: 'Muhammad Haseeb',
    shortName: 'Haseeb',
    monogram: 'MH',
    role: 'Founder & CEO',
    blurb: 'Scopes every project, designs the systems and builds the ERP and agent layers.',
    links: {
      linkedin: 'https://www.linkedin.com/in/muhammad-haseeb-739884317',
    },
  },
  siddique: {
    id: 'siddique',
    name: 'Muhammad Siddique',
    shortName: 'Siddique',
    monogram: 'MS',
    role: 'Backend developer',
    blurb: 'Django and databases for the systems we ship.',
    links: {},
  },
  zahid: {
    id: 'zahid',
    name: 'Zahid Rahim',
    shortName: 'Zahid',
    monogram: 'ZR',
    role: 'Senior graphic and brand designer',
    blurb:
      '15+ years in branding, packaging and digital media. Leads identity, menu design and packaging for restaurant and retail brands.',
    links: {
      linkedin: 'https://www.linkedin.com/in/thezahid/',
      behance: 'https://www.behance.net/thezahid',
    },
  },
  sajid: {
    id: 'sajid',
    name: 'Sajid Rahim',
    shortName: 'Sajid',
    monogram: 'SR',
    role: '3D artist and animator',
    blurb: '3D dish and product renders, motion menus and launch reels.',
    links: {
      behance: 'https://www.behance.net/MotionstudioArts',
    },
  },
  kiran: {
    id: 'kiran',
    name: 'Kiran Haroon',
    shortName: 'Kiran',
    monogram: 'KH',
    role: 'Social media manager',
    blurb: 'Content calendar, Meta ads, loyalty pushes and repeat-order campaigns.',
    links: {},
  },
} as const satisfies Record<string, TeamMember>;
