import { BASE_URL } from './alias';

export interface Crumb {
  name: string;
  /** Absolute URL or a site path starting with `/`. */
  item: string;
}

export const HOME_CRUMB: Crumb = { name: 'Home', item: BASE_URL };

const absolute = (item: string) =>
  item.startsWith('/') ? `${BASE_URL}${item}` : item;

/** schema.org BreadcrumbList for a trail that starts at the home page. */
export const generateBreadcrumbSchema = (trail: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map((crumb, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: crumb.name,
    item: absolute(crumb.item),
  })),
});

export type PlaybookSection = 'expertise' | 'insights';

const PLAYBOOK_SECTION_NAMES: Record<PlaybookSection, string> = {
  expertise: 'Expertise',
  insights: 'Insights',
};

/** Home > Playbook (> Expertise | Insights) for the playbook pages. */
export const playbookTrail = (section?: PlaybookSection): Crumb[] => [
  HOME_CRUMB,
  { name: 'Playbook', item: '/playbook' },
  ...(section
    ? [{ name: PLAYBOOK_SECTION_NAMES[section], item: `/playbook/${section}` }]
    : []),
];
