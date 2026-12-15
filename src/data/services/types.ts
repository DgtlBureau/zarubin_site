export type ServiceSlug = 'managed-it' | 'custom-software-development';

export interface ServiceCard {
  title: string;
  text: string;
  /** Short list under the text: what the card covers. */
  items?: string[];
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

export interface ServiceHeroContent {
  eyebrow: string;
  h1: string;
  lead: string;
  facts: string[];
  cta: string;
}

export interface ServiceFormContent {
  title: string;
  subtitle: string;
  needPlaceholder: string;
  submit: string;
}
