import { MenuItems } from './enums';

interface MenuListItem {
  id: number;
  name: string;
  link: string;
  isHighlighted?: boolean;
  isExternal?: boolean;
  /** Links of a dropdown; the item itself is then a label, not a page. */
  children?: { name: string; link: string; description: string }[];
}

/** Service pages shown under "Services" in the header and the mobile menu. */
export const servicesMenu = [
  {
    name: 'Managed IT Services',
    link: '/managed-it',
    description:
      'Fixed-fee IT support for businesses in Irvine and Orange County.',
  },
  {
    name: 'Custom Software Development',
    link: '/custom-software-development',
    description:
      'Web and mobile apps, integrations and AI features built for your business.',
  },
];

export const menuListLayer: MenuListItem[] = [
  {
    id: 7,
    name: MenuItems.SERVICES,
    link: servicesMenu[0].link,
    children: servicesMenu,
  },
  {
    id: 1,
    name: MenuItems.PLAYBOOK,
    link: `/${MenuItems.PLAYBOOK.toLowerCase()}`,
  },
  { id: 2, name: MenuItems.CASES, link: `/${MenuItems.CASES.toLowerCase()}` },
  {
    id: 3,
    name: MenuItems.INVESTMENTS,
    link: `/${MenuItems.INVESTMENTS.toLowerCase()}`,
  },
  {
    id: 5,
    name: MenuItems.COMPARISON,
    link: `/${MenuItems.COMPARISON.toLowerCase()}`,
  },
  {
    id: 6,
    name: MenuItems.REVANTA_SPORTS,
    link: '/revanta',
    isHighlighted: true,
  },
];
