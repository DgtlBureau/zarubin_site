// Article dates from markdown frontmatter, shared by the article pages, the
// RSS feeds and next-sitemap.config.mjs. Plain JS (not TS) so that the sitemap
// config can import it without a transpiler.
//
// Frontmatter keeps dates as 'DD-MM-YYYY' strings. `updated` is optional and
// set by hand when an article is substantially revised. An unquoted
// YYYY-MM-DD value is parsed by YAML into a Date, so both forms are accepted.

const DMY_RE = /^(\d{2})-(\d{2})-(\d{4})$/;

const pad = (n) => String(n).padStart(2, '0');

/**
 * @param {unknown} value frontmatter value: 'DD-MM-YYYY' or a Date
 * @returns {string | null} calendar date as 'YYYY-MM-DD', or null if invalid
 */
export function parseArticleDate(value) {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return null;
    // YAML dates are UTC midnight; read them in UTC to keep the same day.
    return `${value.getUTCFullYear()}-${pad(value.getUTCMonth() + 1)}-${pad(value.getUTCDate())}`;
  }
  if (typeof value !== 'string') return null;
  const match = DMY_RE.exec(value.trim());
  if (!match) return null;
  const [, dd, mm, yyyy] = match;
  const day = Number(dd);
  const month = Number(mm);
  const year = Number(yyyy);
  // Reject impossible dates such as 31-02-2026 instead of rolling them over.
  const check = new Date(Date.UTC(year, month - 1, day));
  if (
    check.getUTCFullYear() !== year ||
    check.getUTCMonth() !== month - 1 ||
    check.getUTCDate() !== day
  ) {
    return null;
  }
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Published and last-modified dates of an article. `modified` falls back to
 * `published` when there is no valid `updated` value, and never precedes it.
 *
 * @param {{ date?: unknown, updated?: unknown }} data frontmatter
 * @returns {{ published: string | null, modified: string | null }}
 */
export function getArticleDates(data) {
  const published = parseArticleDate(data?.date);
  const updated = parseArticleDate(data?.updated);
  const modified =
    updated && (!published || updated > published) ? updated : published;
  return { published, modified };
}
