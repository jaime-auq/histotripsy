// Partnership models, detail copy from Figma (Partnership models 147:1233 / 147:1493 / 147:1536).
// No pricing on purpose (content rules). `id` is the anchor used by "Learn more" links.
//
// TODO(client): model terms (credit review for leases, "Path to Own", R&D budget and patent
// funding, extra capital) come from Figma. Confirm the wording before launch.
import type { CheckItem } from '../components/ui/CheckList.astro';

export interface PartnershipModel {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  points: CheckItem[];
}

export const partnershipModels: PartnershipModel[] = [
  {
    id: 'pay-per-case',
    name: 'Pay Per Case',
    tagline: 'Pay only when you treat.',
    summary:
      'Get the Edison System with no upfront cost for the machine. You pay a fee for each procedure performed.',
    points: [
      { title: 'No upfront cost for the system', text: 'The equipment is placed at your facility.' },
      { title: 'A fee per procedure', text: 'You are charged for each procedure performed.' },
      { title: 'Consumables in stock', text: 'We stock your first consumables at the start.' },
    ],
  },
  {
    id: 'fmv-lease',
    name: 'FMV Lease',
    tagline: 'A predictable lease, with full service included.',
    summary:
      'Lease the Edison System at fair market value. We take care of the equipment, the maintenance and your supplies.',
    points: [
      // Figma: "Edison Histotripsy System". Changed to "Edison System" per content rules.
      { title: 'Equipment provided', text: 'We provide the Edison System.' },
      { title: 'All maintenance included', text: 'We handle all maintenance services.' },
      { title: 'Consumables delivered', text: 'We stock and deliver your consumables.' },
      { title: 'Supply chain covered', text: 'We take care of your other supply chain needs.' },
      { title: 'Flexible terms', text: 'Lease terms depend on a credit review.' },
    ],
  },
  {
    id: 'joint-venture',
    name: 'Joint Venture Partnership',
    tagline: 'Shared ownership, shared upside.',
    summary: 'A low-risk way to acquire the equipment, with the upside of ownership and extra working capital.',
    points: [
      { title: 'Equipment funded by us', text: 'Histotripsy Enterprises funds the machinery and equipment.' },
      {
        title: 'Ownership stake',
        text: 'You provide the surgical site and an equity contribution, and share in the ownership.',
      },
      { title: 'Extra capital for your facility', text: 'Additional funds to invest in your facility, staff and amenities.' },
      { title: 'Marketing and patient coordination', text: 'Support to help patients find and reach your center.' },
      { title: 'Engineering and software support', text: 'Technical help from a team that knows the system.' },
      { title: 'Research and development', text: 'A budget for R&D, with potential funding for patents.' },
    ],
  },
];
