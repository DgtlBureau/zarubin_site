import { parseArticleDate } from '@/src/lib/articleDates/articleDates.mjs';
import { BASE_URL, SITE_NAME } from './alias';
import { generateBreadcrumbSchema, HOME_CRUMB } from './breadcrumbSchema';
import { MenuItems } from './enums';
import { toAbsoluteUrl } from './faqSchema';
import { isShareableImage, ShareImage, SHARE_IMAGES } from './openGraphParams';
import { Post } from './types';

/** instructions/SEO.md: titles up to 60 characters. */
export const SEO_TITLE_MAX = 60;

export const CASES_PATH = `/${MenuItems.CASES.toLowerCase()}`;

/** Frontmatter fields of a case that its SEO depends on. */
export interface CaseSeoData {
  title: string;
  name: string;
  description: string;
  seoTitle?: string;
  bannerImage?: string;
  /** false: the banner shows third-party logos, use the brand image. */
  shareBanner?: boolean;
  date?: string;
  type?: string;
  industries?: string[];
}

export const casePath = (slug: string) => `${CASES_PATH}/${slug}`;

/** `seoTitle` when set, else the title with the brand if it still fits. */
export const caseSeoTitle = ({ title, seoTitle }: CaseSeoData): string => {
  if (seoTitle) return seoTitle;
  const branded = `${title} | ${SITE_NAME}`;
  return branded.length <= SEO_TITLE_MAX ? branded : title;
};

/** The banner when it works as a share image, else the software image. */
export const caseShareImage = (data: CaseSeoData): ShareImage =>
  data.shareBanner !== false && isShareableImage(data.bannerImage)
    ? { url: data.bannerImage as string, alt: `${data.name}: ${data.title}` }
    : SHARE_IMAGES.customSoftware;

/** Article and BreadcrumbList for one case page. */
export const generateCaseSchemas = (slug: string, data: CaseSeoData) => {
  const url = `${BASE_URL}${casePath(slug)}`;
  const published = parseArticleDate(data.date);
  const organization = {
    '@type': 'Organization',
    name: SITE_NAME,
    url: BASE_URL,
  };

  const article = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.title,
    description: data.description,
    url,
    image: toAbsoluteUrl(caseShareImage(data).url),
    ...(published && { datePublished: published }),
    author: organization,
    publisher: organization,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    keywords: data.industries?.join(', ') || '',
  };

  const breadcrumbs = generateBreadcrumbSchema([
    HOME_CRUMB,
    { name: MenuItems.CASES, item: CASES_PATH },
    { name: data.title, item: url },
  ]);

  return [article, breadcrumbs];
};

/** Case types and industries that put a case in the sports group. */
const SPORTS_MARKERS = new Set(['sports', 'soccer', 'hockey']);

export const isSportsCase = ({ type, industries }: CaseSeoData): boolean =>
  [type, ...(industries ?? [])].some(
    (value) => value && SPORTS_MARKERS.has(value.toLowerCase()),
  );

/** Playbook sub-categories that discuss what a case industry tag is about. */
const INDUSTRY_TOPICS: Record<string, string[]> = {
  fintech: ['Fintech', 'Compliance'],
  'compliant ai': ['Compliance', 'AI Engineering'],
  'fda compliance': ['Compliance'],
  'pharma ai': ['Compliance', 'AI Engineering'],
  'ai agents': ['AI Engineering'],
  'rag systems': ['AI Engineering'],
  'ai orchestration': ['AI Engineering'],
  'erp automation': ['AI Engineering', 'Administrative'],
  'crm integration': ['AI Engineering'],
  'api workflow': ['AI Engineering'],
  'mobile apps': ['AI Engineering'],
  web: ['AI Engineering'],
};

export const RELATED_ARTICLES_LIMIT = 6;

/** Case words (name, type, industry tags) an article title or tag may share. */
const caseTerms = ({ name, type, industries }: CaseSeoData): string[] =>
  [name, type, ...(industries ?? [])]
    .filter((term): term is string => Boolean(term))
    .map((term) => term.toLowerCase())
    .filter((term) => term.length >= 3);

/**
 * Articles of the playbook sub-categories that match the case: Sports for a
 * sports case, otherwise the topics of its industry tags. Articles whose
 * title or tags name the case, its type or an industry tag come first, then
 * the newest. `posts` must be sorted newest first; an empty result means the
 * block is not shown.
 */
export const relatedArticlesForCase = (
  data: CaseSeoData,
  posts: Post[],
  limit = RELATED_ARTICLES_LIMIT,
): Post[] => {
  const topics = new Set(
    isSportsCase(data)
      ? ['Sports']
      : (data.industries ?? []).flatMap(
          (industry) => INDUSTRY_TOPICS[industry.toLowerCase()] ?? [],
        ),
  );
  const terms = caseTerms(data);
  const hits = (post: Post) => {
    const text = `${post.title} ${post.tag ?? ''}`.toLowerCase();
    return terms.filter((term) => text.includes(term)).length;
  };
  return posts
    .filter((post) => post.subCategory && topics.has(post.subCategory))
    .map((post, order) => ({ post, order, score: hits(post) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(({ post }) => post);
};

/** Business cases that lead /cases, strongest proof for a US buyer first. */
export const FEATURED_CASE_SLUGS = [
  'personiway',
  'oazis',
  'jedipay',
  'grid_capital',
  'regfo',
  'lux_today',
];

const featuredRank = (slug: string) => {
  const rank = FEATURED_CASE_SLUGS.indexOf(slug);
  return rank === -1 ? FEATURED_CASE_SLUGS.length : rank;
};

/**
 * Business cases before sports ones; inside each group the featured slugs
 * first, then newest first. Returns a new array.
 */
export const orderCases = <T extends CaseSeoData & { slug: string }>(
  cases: T[],
): T[] =>
  [...cases].sort((a, b) => {
    const group = Number(isSportsCase(a)) - Number(isSportsCase(b));
    if (group) return group;
    const featured = featuredRank(a.slug) - featuredRank(b.slug);
    if (featured) return featured;
    const dateA = parseArticleDate(a.date) ?? '';
    const dateB = parseArticleDate(b.date) ?? '';
    return dateB.localeCompare(dateA);
  });
