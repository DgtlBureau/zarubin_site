import { COMPANY } from '../data/company';
import { ServiceFaq, ServiceMeta } from '../data/services/types';
import { BASE_URL } from './alias';

/** Orange County cities and the county itself, for `areaServed`. */
export const localAreaServed = () => [
  ...COMPANY.serviceCities.map((name) => ({ '@type': 'City', name })),
  { '@type': 'AdministrativeArea', name: `${COMPANY.county}, California` },
];

interface ServiceSchemaInput {
  meta: ServiceMeta;
  /** schema.org serviceType, in plain words. */
  serviceType: string;
  /** Names of what the service includes, for the offer catalog. */
  offers: string[];
  faq: ServiceFaq[];
  /** Starting price in USD per user per month, if it is public. */
  priceFrom?: number;
}

/** Service + BreadcrumbList + FAQPage for one service page. */
export function generateServicePageSchemas({
  meta,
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
    areaServed: localAreaServed(),
    ...(priceFrom && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: priceFrom,
          priceCurrency: 'USD',
          unitText: 'user per month',
          description: 'Starting price',
        },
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

  const breadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: meta.pageName,
        item: url,
      },
    ],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };

  return [service, breadcrumbs, faqPage];
}
