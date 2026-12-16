import { COMPANY } from '../data/company';
import { ServiceFaq } from '../data/services/types';
import { BASE_URL } from './alias';

// The state is part of the name: "Orange" alone reads as the county
const cityArea = (name: string) => ({
  '@type': 'City',
  name: `${name}, California`,
});

/** Orange County cities and the county itself, for `areaServed`. */
export const localAreaServed = () => [
  ...COMPANY.serviceCities.map(cityArea),
  { '@type': 'AdministrativeArea', name: `${COMPANY.county}, California` },
];

/** What the schemas need to know about a page. */
interface SchemaPage {
  /** Path without the leading slash: `managed-it` or `managed-it/anaheim`. */
  slug: string;
  pageName: string;
  /** Short name of the page in breadcrumbs; `pageName` by default. */
  crumb?: string;
  description: string;
}

interface ServiceSchemaInput {
  meta: SchemaPage;
  /** Parent page for the breadcrumbs of a city or industry page. */
  parent?: SchemaPage;
  /** One city instead of the whole service area, for a city page. */
  city?: string;
  /** Kind of business the page is written for, for an industry page. */
  audience?: string;
  /** schema.org serviceType, in plain words. */
  serviceType: string;
  /** Names of what the service includes, for the offer catalog. */
  offers: string[];
  faq: ServiceFaq[];
  /** Starting price in USD per user per month, if it is public. */
  priceFrom?: number;
}

/** FAQPage for the questions shown on a page. */
export const generateFaqSchema = (faq: ServiceFaq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: { '@type': 'Answer', text: item.answer },
  })),
});

/** Starting price of managed IT, the same on every page that shows it. */
export const startingPrice = (price: number) => ({
  '@type': 'UnitPriceSpecification',
  price,
  priceCurrency: 'USD',
  unitText: 'user per month',
  description: 'Starting price',
});

/** Service + BreadcrumbList + FAQPage for one service page. */
export function generateServicePageSchemas({
  meta,
  parent,
  city,
  audience,
  serviceType,
  offers,
  faq,
  priceFrom,
}: ServiceSchemaInput) {
  const url = `${BASE_URL}/${meta.slug}`;

  const service = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: meta.pageName,
    serviceType,
    description: meta.description,
    url,
    provider: { '@id': `${BASE_URL}/#service` },
    areaServed: city
      ? [
          cityArea(city),
          {
            '@type': 'AdministrativeArea',
            name: `${COMPANY.county}, California`,
          },
        ]
      : localAreaServed(),
    ...(audience && {
      audience: { '@type': 'BusinessAudience', name: audience },
    }),
    ...(priceFrom && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        priceSpecification: startingPrice(priceFrom),
      },
    }),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: serviceType,
      itemListElement: offers.map((name) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name },
      })),
    },
  };

  const trail = [
    { name: 'Home', item: BASE_URL },
    ...(parent
      ? [
          {
            name: parent.crumb ?? parent.pageName,
            item: `${BASE_URL}/${parent.slug}`,
          },
        ]
      : []),
    { name: meta.crumb ?? meta.pageName, item: url },
  ];
  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      ...crumb,
    })),
  };

  return [service, breadcrumbs, generateFaqSchema(faq)];
}
