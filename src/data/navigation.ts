// Single source for site links. Used by Header, MobileMenu and Footer.
// Labels match Figma (Home frame, nodes 230:142 header and 21:480 footer).

export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  items: NavLink[];
}

export type NavEntry = NavLink | NavGroup;

export const isGroup = (entry: NavEntry): entry is NavGroup => 'items' in entry;

export const CONTACT_EMAIL = 'contact@histotripsyenterprises.com';
export const LOCATION = 'Chicago, IL';
export const HISTOSONICS_URL = 'https://histosonics.com';

const partnership: NavGroup = {
  label: 'Partnership',
  items: [
    { label: 'Partner with us', href: '/partners' },
    { label: 'Partnership models', href: '/partnership-models' },
  ],
};

const resources: NavGroup = {
  label: 'Resources',
  items: [
    { label: 'Blog', href: '/blog' },
    { label: 'Knowledge Base', href: '/knowledge-base' },
    { label: 'Financing', href: '/financing' },
  ],
};

export const mainNav: NavEntry[] = [
  { label: 'About', href: '/about' },
  { label: 'Technology & Science', href: '/technology-science' },
  { label: 'Hope Centers', href: '/hope-centers' },
  partnership,
  resources,
];

export const headerCta: NavLink = { label: 'Contact', href: '/contact' };

export const footerColumns: NavGroup[] = [
  {
    label: 'Histotripsy',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Technology & Science', href: '/technology-science' },
      { label: 'Hope Centers', href: '/hope-centers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    label: 'Partners',
    items: [
      { label: 'Partner With Us', href: '/partners' },
      // TODO(client): Figma footer says "Payment Models"; the page is "Partnership models". Confirm label.
      { label: 'Payment Models', href: '/partnership-models' },
    ],
  },
  {
    label: 'Resources',
    items: resources.items,
  },
];

export const legalLinks: NavLink[] = [
  // TODO(client): Privacy Policy and Terms are placeholder pages until the client sends the text.
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms and Conditions', href: '/terms' },
];
