// Shared builder for the RSS feeds (/rss.xml and the two category feeds).
// JS like the route handlers, because the `rss` package ships no types.
import { getArticleDates } from '@/src/lib/articleDates/articleDates.mjs';
import { BASE_URL } from '@/src/utils/alias';
import { MenuItems } from '@/src/utils/enums';
import RSS from 'rss';

/**
 * @param {'expertise' | 'insights'} category
 * @param {string} slug
 */
export const articleUrl = (category, slug) =>
  `${BASE_URL}/${MenuItems.PLAYBOOK.toLowerCase()}/${category}/${slug}`;

/**
 * RSS 2.0 document for playbook articles, newest first.
 *
 * @param {{
 *   title: string,
 *   description: string,
 *   feedPath: string,
 *   articles: { category: 'expertise' | 'insights', post: { slug: string, title: string, description: string, date: string } }[],
 * }} options feedPath is the site path of the feed itself, e.g. '/rss.xml'
 * @returns {string}
 */
export const buildArticleFeed = ({
  title,
  description,
  feedPath,
  articles,
}) => {
  const feed = new RSS({
    title,
    description,
    site_url: BASE_URL,
    feed_url: `${BASE_URL}${feedPath}`,
    copyright: `${new Date().getFullYear()} The BrightByte`,
    language: 'en-us',
  });

  articles
    .map((article) => ({
      ...article,
      published: getArticleDates(article.post).published,
    }))
    .sort((a, b) => (b.published ?? '').localeCompare(a.published ?? ''))
    .forEach(({ category, post, published }) => {
      const url = articleUrl(category, post.slug);
      feed.item({
        title: String(post.title),
        description: String(post.description),
        url,
        guid: url,
        date: published ? `${published}T00:00:00Z` : undefined,
      });
    });

  return feed.xml({ indent: true });
};

export const RSS_HEADERS = {
  'Content-Type': 'application/rss+xml; charset=utf-8',
  'X-Robots-Tag': 'noindex, follow',
};
