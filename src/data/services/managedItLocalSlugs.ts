// Slugs of the city and industry pages under /managed-it, industries first.
// A plain list without the page content: the sitemap config and the
// thank-you page read it. Every slug must have a page in managedItLocal.ts;
// the route checks this at build time.
export const MANAGED_IT_LOCAL_SLUGS = [
  'construction',
  'wholesale-logistics',
  'manufacturing',
  'irvine',
  'anaheim',
  'santa-ana',
  'orange',
  'fullerton',
] as const;

export type LocalSlug = (typeof MANAGED_IT_LOCAL_SLUGS)[number];
