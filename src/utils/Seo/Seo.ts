import {
  BASE_URL,
  DEFAULT_SEO_ALTERNATES_TITLE,
  SITE_NAME,
} from '@/src/utils/alias';
import { openGraphImage, ShareImage } from '@/src/utils/openGraphParams';
import { Metadata } from 'next';

type IOgType = 'website' | 'article' | 'book' | 'profile';

interface ISeo {
  title: string;
  description: string;
  alternatesTitle?: string;
  ogType?: IOgType;
  ogSiteName?: string;
  ogImage?: string;
  ogImageAlt?: string;
  /** A prepared share image; `ogImage` and `ogImageAlt` win over it. */
  shareImage?: ShareImage;
  canonicalPath?: string;
  rssPath?: string;
  ogUrlPath?: string;
}

export function Seo({
  title,
  description,
  alternatesTitle,
  canonicalPath,
  rssPath,
  ogType = 'website',
  ogSiteName,
  ogImage,
  ogImageAlt,
  shareImage,
  ogUrlPath,
}: ISeo): Metadata {
  return {
    title,
    description,
    metadataBase: new URL(BASE_URL),
    icons: {
      icon: '/favicon.svg',
    },
    alternates: {
      canonical: new URL(`${BASE_URL}/${canonicalPath || ''}`),
      types: alternatesTitle
        ? {
            'application/rss+xml': [
              {
                title: alternatesTitle || DEFAULT_SEO_ALTERNATES_TITLE,
                url: `${BASE_URL}/${rssPath || 'rss.xml'}`,
              },
            ],
          }
        : undefined,
    },
    openGraph: {
      type: ogType,
      locale: 'en_US',
      siteName: ogSiteName || SITE_NAME,
      ...openGraphImage(
        ogImage ?? shareImage?.url,
        ogImageAlt ?? shareImage?.alt,
      ),
      title,
      description,
      url: `${BASE_URL}/${ogUrlPath || ''}`,
    },
  };
}
