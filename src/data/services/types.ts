import { LocalSlug } from './managedItLocalSlugs';

export type ServiceSlug = 'managed-it' | 'custom-software-development';

export interface ServiceCard {
  title: string;
  text: string;
  /** Short list under the text: what the card covers. */
  items?: string[];
  /** Link under the card, for cards that lead to another page. */
  link?: { href: string; label: string };
}

export interface ServiceStep {
  title: string;
  text: string;
  /** Short duration label under the step; omitted when we do not promise one. */
  detail?: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceMeta {
  slug: ServiceSlug;
  /** Name of the service as written to the lead message and analytics. */
  serviceName: string;
  title: string;
  /** Page name without the brand, for breadcrumbs and JSON-LD. */
  pageName: string;
  description: string;
  keywords: string[];
}

/** Photo of the place in the first screen, with the credit its license asks for. */
export interface HeroPhoto {
  src: string;
  alt: string;
  /** What is in the photo, shown before the credit. */
  place: string;
  author: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
  /** CSS object-position that keeps the subject in both crops. */
  position: string;
}

export interface ServiceHeroContent {
  eyebrow: string;
  h1: string;
  lead: string;
  facts: string[];
  cta: string;
  /** One line under the button that names the real next step. */
  ctaNote?: string;
  /** Text link under the facts, to a block of the same page. */
  secondary?: { href: string; label: string };
  photo?: HeroPhoto;
}

/** One option of the "What do you need?" question in the home page form. */
export interface ServiceChoice {
  slug: ServiceSlug | 'other';
  /** Name written to the lead message. */
  serviceName: string;
  label: string;
}

export interface ServiceFormContent {
  title: string;
  subtitle: string;
  needPlaceholder: string;
  submit: string;
}

// Local pages under /managed-it: one page per city and one per industry.
// There are no industry-by-city pages, see instructions/SEO.md, section 10.

export interface LocalFact {
  label: string;
  value: string;
}

/** Link card to another page of the same service. */
export interface PageLink {
  href: string;
  name: string;
  teaser: string;
}

/** Text on the left and a titled list on the right. */
export interface SplitContent {
  title: string;
  text: string[];
  listTitle: string;
  items: string[];
}

export interface CardsContent {
  title: string;
  intro?: string;
  cards: ServiceCard[];
}

interface LocalPageBase {
  /** Last URL segment: /managed-it/<slug>. */
  slug: LocalSlug;
  /** Short name for links and breadcrumbs: "Anaheim", "Construction". */
  name: string;
  /** One line under the name in link cards on the hub and related pages. */
  teaser: string;
  title: string;
  /** Page name without the brand, for breadcrumbs and JSON-LD. */
  pageName: string;
  description: string;
  keywords: string[];
  hero: ServiceHeroContent;
  faq: ServiceFaq[];
  /** Slugs of other local pages to link from this one. */
  related: LocalSlug[];
  relatedTitle: string;
  form: ServiceFormContent;
}

export interface CityPage extends LocalPageBase {
  kind: 'city';
  hero: ServiceHeroContent & { photo: HeroPhoto };
  /** City name for JSON-LD `areaServed`. */
  city: string;
  /** Which companies in the city the service is for. */
  audience: CardsContent;
  /** Districts we cover and how on-site work is arranged. */
  coverage: SplitContent;
  /** Captions of the service diagram: who asks and the three outcomes. */
  flow: { audience: string; remote: string; visit: string; software: string };
  /** Terms under the price lists that matter in this city. */
  priceNote: string;
}

export interface IndustryPage extends LocalPageBase {
  kind: 'industry';
  /** Call to action in the middle of the page. */
  cta: { title: string; text: string; button: string };
  /** Short facts under the hero, written so each line answers a question. */
  glanceTitle: string;
  glance: LocalFact[];
  /** Who the page is for, for JSON-LD `audience`. */
  audienceName: string;
  /** Where IT fails in this kind of company. */
  problems: CardsContent;
  /** What we manage for this kind of company. */
  scope: CardsContent;
  /** What our developers connect for this kind of company. */
  integrations: SplitContent;
  /** Case study that fits the industry, linked under the integrations. */
  caseLink?: { href: string; label: string };
  /** One block that only this industry has. */
  special: SplitContent;
}

export type ManagedItLocalPage = CityPage | IndustryPage;
