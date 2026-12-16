import { BASE_URL } from './alias';
import { DEFAULT_SHARE_IMAGE } from './shareImages';

const DEFAULT_ARTICLE_IMAGE = DEFAULT_SHARE_IMAGE.url;
const PUBLISHER_LOGO = '/assets/images/info/default_logo.png';

/** Schema.org consumers need absolute URLs; site paths get the site origin. */
export function toAbsoluteUrl(url: string): string {
  if (/^https?:\/\//i.test(url)) return url;
  if (url.startsWith('//')) return `https:${url}`;
  return `${BASE_URL}${url.startsWith('/') ? '' : '/'}${url}`;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export function generateFAQSchema(faqs: FAQItem[]): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return JSON.stringify(schema);
}

export function generateArticleSchema({
  title,
  description,
  image,
  datePublished,
  dateModified,
  authorName,
  url,
}: {
  title: string;
  description: string;
  image?: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  url: string;
}): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    image: toAbsoluteUrl(image || DEFAULT_ARTICLE_IMAGE),
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'The BrightByte',
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(PUBLISHER_LOGO),
      },
    },
    datePublished,
    dateModified: dateModified || datePublished,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
  };

  return JSON.stringify(schema);
}

export interface CollectionPageItem {
  title: string;
  description: string;
  url: string;
  datePublished?: string;
  image?: string;
}

export function generateCollectionPageSchema({
  name,
  description,
  url,
  items,
}: {
  name: string;
  description: string;
  url: string;
  items: CollectionPageItem[];
}): string {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url,
    publisher: {
      '@type': 'Organization',
      name: 'The BrightByte',
      logo: {
        '@type': 'ImageObject',
        url: toAbsoluteUrl(PUBLISHER_LOGO),
      },
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: item.url,
        item: {
          '@type': 'Article',
          headline: item.title,
          description: item.description,
          url: item.url,
          datePublished: item.datePublished,
          image: item.image ? toAbsoluteUrl(item.image) : undefined,
        },
      })),
    },
  };

  return JSON.stringify(schema);
}
