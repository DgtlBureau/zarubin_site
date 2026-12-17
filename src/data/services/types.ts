import type { LucideIcon } from 'lucide-react';
import { LocalSlug } from './managedItLocalSlugs';

export type ServiceSlug = 'managed-it' | 'custom-software-development';

export interface ServiceCard {
  title: string;
  text: string;
  icon?: LucideIcon;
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

/** Photo with the credit its license asks for. */
export interface CreditedPhoto {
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
  photo?: CreditedPhoto;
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

/** Drawing of the client's workplace in the service diagram. */
export type FlowScene = 'office' | 'construction' | 'warehouse' | 'factory';

/** Captions of the service diagram: who asks and the three outcomes. */
export interface ServiceFlow {
  scene: FlowScene;
  place: string;
  audience: string;
  remote: string;
  visit: string;
  software: string;
}

/** Systems or data our developers connect with one other system. */
export interface SystemLink {
  from: string[];
  to: string;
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
  hero: ServiceHeroContent & { photo: CreditedPhoto };
  flow: ServiceFlow;
  /** Terms under the price lists that matter on this page. */
  priceNote: string;
  faqTitle: string;
  faq: ServiceFaq[];
  /** Slugs of other local pages to link from this one. */
  related: LocalSlug[];
  relatedTitle: string;
  /** Card next to the questions, with the phone and the button. */
  ask: { title: string; text?: string };
  form: ServiceFormContent;
}

export interface CityPage extends LocalPageBase {
  kind: 'city';
  /** City name for JSON-LD `areaServed`. */
  city: string;
  /** Which companies in the city the service is for. */
  audience: CardsContent;
  /** Districts we cover and how on-site work is arranged. */
  coverage: SplitContent;
}

export interface IndustryPage extends LocalPageBase {
  kind: 'industry';
  /** Who the page is for, for JSON-LD `audience`. */
  audienceName: string;
  /** Where IT fails in this kind of company. */
  problems: CardsContent;
  /** What we manage for this kind of company. */
  scope: CardsContent;
  /** What our developers connect for this kind of company. */
  integrations: { title: string; text: string[]; links: SystemLink[] };
  /** Case study that fits the industry, linked under the integrations. */
  caseLink?: { href: string; label: string };
  /** One block that only this industry has. */
  special: SplitContent & { photo: CreditedPhoto };
}

export type ManagedItLocalPage = CityPage | IndustryPage;
