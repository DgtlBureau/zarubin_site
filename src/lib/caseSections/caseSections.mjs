// Splits a case study body into its `## ` sections. Plain JS so node:test can
// import it directly.

/**
 * @typedef {{ heading: string, markdown: string }} CaseSection
 */

const STOP_WORDS = new Set([
  'with',
  'that',
  'this',
  'from',
  'into',
  'for',
  'and',
  'the',
  'their',
  'using',
  'based',
  'allowing',
  'ensuring',
]);

/** Content words, lower case, crude singular form, for overlap checks. */
const contentWords = (text) =>
  new Set(
    text
      .toLowerCase()
      .replace(/<[^>]+>|[*_`#[\]()]/g, ' ')
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length >= 4 && !STOP_WORDS.has(word))
      .map((word) => word.replace(/(ies|es|s)$/, '')),
  );

/** Share of the section's content words that also occur in the description. */
export function overlapWithDescription(sectionText, description) {
  const words = contentWords(sectionText);
  if (words.size === 0) return 1;
  const descriptionWords = contentWords(description);
  let shared = 0;
  for (const word of words) if (descriptionWords.has(word)) shared += 1;
  return shared / words.size;
}

/** At or above this share an "About" section says nothing new. */
export const REPEAT_THRESHOLD = 0.6;

/**
 * @param {string} markdown case body without frontmatter
 * @returns {CaseSection[]} every `## ` section in order (text before the first
 *   heading is kept as a section without a heading)
 */
export function splitCaseSections(markdown) {
  return markdown
    .split(/^(?=## )/m)
    .map((chunk) => chunk.trim())
    .filter(Boolean)
    .map((chunk) => {
      const match = /^## (.*)$/m.exec(chunk);
      const isHeaded = chunk.startsWith('## ') && match;
      return {
        heading: isHeaded ? match[1].trim() : '',
        markdown: chunk,
      };
    });
}

/**
 * Sections to show under the case description: all of them, except a leading
 * "About" whose text only repeats the description shown above it.
 *
 * @param {string} markdown
 * @param {string} description
 * @returns {CaseSection[]}
 */
export function visibleCaseSections(markdown, description) {
  const sections = splitCaseSections(markdown);
  const [first, ...rest] = sections;
  if (
    first &&
    first.heading.toLowerCase() === 'about' &&
    overlapWithDescription(
      first.markdown.replace(/^## .*$/m, ''),
      description ?? '',
    ) >= REPEAT_THRESHOLD
  ) {
    return rest;
  }
  return sections;
}
