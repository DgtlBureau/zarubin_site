import { COMPANY } from '../data/company';
import { MANAGED_IT_PRICE_FROM } from '../data/services/managedIt';
import { BASE_URL } from './alias';
import { pageMetadata } from './pageMetadata';
import { localAreaServed, startingPrice } from './serviceSchema';

// Street address is published only in the Google Business Profile; the site
// and the markup name the city, state and ZIP code.
const postalAddress = {
  '@type': 'PostalAddress',
  addressLocality: COMPANY.city,
  addressRegion: COMPANY.region,
  postalCode: COMPANY.postalCode,
  addressCountry: COMPANY.country,
};

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${BASE_URL}/#organization`,
    name: 'The BrightByte',
    legalName: 'The BrightByte Capital LLC',
    alternateName: 'BrightByte',
    url: BASE_URL,
    logo: `${BASE_URL}/assets/images/icons/favicon.svg`,
    description: pageMetadata.main.description,
    foundingDate: '2018',
    founder: {
      '@type': 'Person',
      name: 'Vitaliy Zarubin',
      url: 'https://www.linkedin.com/in/vitaliy-zarubin-397844102/',
    },
    address: postalAddress,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    sameAs: [
      'https://www.linkedin.com/in/vitaliy-zarubin-397844102/',
      'https://www.linkedin.com/company/thebrightbyte/',
    ],
    knowsAbout: [
      'Managed IT Services',
      'IT Support',
      'Microsoft 365 Administration',
      'Google Workspace Administration',
      'Network and Wi-Fi Setup',
      'Data Backup and Recovery',
      'Custom Software Development',
      'Web and Mobile Applications',
      'System Integration',
      'Workflow Automation',
      'AI Agents',
      'RAG Systems',
      'Sports Club Software',
      'Sports Ticketing',
      'Fan Loyalty Programs',
    ],
    areaServed: [
      ...localAreaServed(),
      { '@type': 'Country', name: 'United States' },
    ],
    serviceType: [
      'Managed IT Services',
      'Custom Software Development',
      'Mobile App Development',
      'System Integration and Automation',
      'AI Agent Development',
      'Sports Club Software',
    ],
    brand: [
      {
        '@type': 'Brand',
        name: 'Revanta',
        url: `${BASE_URL}/revanta`,
        sameAs: ['https://www.linkedin.com/company/revanta-sports'],
      },
      { '@type': 'Brand', name: 'Regfo', url: 'https://regfo.com' },
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          '@id': `${BASE_URL}/revanta#software`,
          name: 'Revanta',
          url: `${BASE_URL}/revanta`,
          applicationCategory: 'BusinessApplication',
          description:
            'Sports club software by The BrightByte: registration and schedules for clubs and academies, ticketing and fan loyalty for spectator clubs, bookings and QR entry for rinks and arenas.',
          operatingSystem: 'Web',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'SoftwareApplication',
          name: 'Regfo',
          url: 'https://regfo.com',
          applicationCategory: 'BusinessApplication',
          description:
            'AI-powered regulatory workspace for biotech. Analyzes preclinical study reports against FDA, ICH, and CFTC requirements, generates compliance scores, and identifies gaps.',
          operatingSystem: 'Web',
        },
      },
    ],
  };
}

export function generateLocalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${BASE_URL}/#service`,
    name: 'The BrightByte',
    url: BASE_URL,
    logo: `${BASE_URL}/assets/images/icons/favicon.svg`,
    image: `${BASE_URL}/assets/images/icons/favicon.svg`,
    description: pageMetadata.main.description,
    address: postalAddress,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    // Opening hours are left out until the owner confirms them; they must
    // match the Google Business Profile.
    priceRange: `From $${MANAGED_IT_PRICE_FROM} per user per month`,
    parentOrganization: { '@id': `${BASE_URL}/#organization` },
    areaServed: [
      ...localAreaServed(),
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Place', name: 'European Union' },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'IT Services and Software Development',
      itemListElement: [
        {
          '@type': 'Offer',
          priceCurrency: 'USD',
          priceSpecification: startingPrice(MANAGED_IT_PRICE_FROM),
          itemOffered: {
            '@type': 'Service',
            name: 'Managed IT Services',
            url: `${BASE_URL}/managed-it`,
            description:
              'IT support for small and mid-sized businesses in Irvine and Orange County. The fixed monthly fee covers the help desk, Microsoft 365 or Google Workspace, computer updates and backup monitoring.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Software Development',
            url: `${BASE_URL}/custom-software-development`,
            description:
              'Web and mobile applications, integrations and AI features built for your business by a team based in Irvine, California.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Agents and Automation',
            description:
              'AI assistants, document search and automation of manual work, connected to the systems a company already uses.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Sports Club Software',
            url: `${BASE_URL}/revanta`,
            description:
              'Revanta, software by The BrightByte for registration, ticketing, fan loyalty and facility booking.',
          },
        },
      ],
    },
  };
}

/** Site name for search results, with the spellings people type. */
export function generateWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    name: 'The BrightByte',
    alternateName: ['BrightByte', 'Bright Byte'],
    url: `${BASE_URL}/`,
    publisher: { '@id': `${BASE_URL}/#organization` },
  };
}
