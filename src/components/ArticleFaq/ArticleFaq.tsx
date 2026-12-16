import { FAQItem } from '@/src/utils/faqSchema';

export const ARTICLE_FAQ_TITLE = 'Questions and answers';
export const ARTICLE_FAQ_ANCHOR = 'questions-and-answers';

// A heading like this in the article body means the questions are already
// visible, so the frontmatter FAQ must not be rendered a second time.
const BODY_FAQ_HEADING_RE =
  /^#{2,3}\s+(faq|frequently asked questions|questions and answers)\b/im;

export const hasFaqSection = (markdown: string): boolean =>
  BODY_FAQ_HEADING_RE.test(markdown);

/** Keeps only complete entries, so the page and the FAQPage JSON-LD match. */
export const validFaqItems = (faq: unknown): FAQItem[] =>
  Array.isArray(faq)
    ? faq.filter(
        (item): item is FAQItem =>
          typeof item?.question === 'string' &&
          typeof item?.answer === 'string' &&
          item.question.trim() !== '' &&
          item.answer.trim() !== '',
      )
    : [];

interface ArticleFaqProps {
  items: FAQItem[];
  className?: string;
}

/**
 * The article FAQ from frontmatter as plain server HTML. The same items feed
 * the FAQPage JSON-LD, so search engines see marked-up text that readers see.
 */
export const ArticleFaq = ({ items, className }: ArticleFaqProps) => {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={ARTICLE_FAQ_ANCHOR} className={className}>
      <h2 id={ARTICLE_FAQ_ANCHOR}>{ARTICLE_FAQ_TITLE}</h2>
      {items.map((item) => (
        <div key={item.question}>
          <h3>{item.question}</h3>
          <p>{item.answer}</p>
        </div>
      ))}
    </section>
  );
};
