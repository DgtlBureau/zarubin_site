import { JsonLd } from '@/src/components/Services/JsonLd';
import {
  generateBreadcrumbSchema,
  playbookTrail,
} from '@/src/utils/breadcrumbSchema';
import { ArticleIndex } from '@/src/components/PlaybookClient/ArticleIndex';
import { PlaybookClient } from '@/src/components/PlaybookClient/PlaybookClient';
import { contentTrimming } from '@/src/utils/contentTrimming';
import { MenuItems } from '@/src/utils/enums';
import { getInsightsMetadata } from '@/src/utils/getInsightsMetadata';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { postsSorting } from '@/src/utils/postsSorting';
import { Seo } from '@/src/utils/Seo/Seo';

const title = pageMetadata.insights.title;
const description = contentTrimming(pageMetadata.insights.description, 155);

export async function generateMetadata() {
  return Seo({
    title,
    description,
    rssPath: `${MenuItems.PLAYBOOK.toLowerCase()}/insights/rss.xml`,
    alternatesTitle: 'The BrightByte Insights',
    ogUrlPath: `${MenuItems.PLAYBOOK.toLowerCase()}/insights`,
    ogType: 'article',
  });
}

const insightsArticles = getInsightsMetadata();
const sortedInsightsArticles = postsSorting(insightsArticles);

export default function InsightsPage() {
  return (
    <div className='h-full w-full'>
      <JsonLd schemas={[generateBreadcrumbSchema(playbookTrail('insights'))]} />
      {/* No Suspense: the filters read the URL in their own boundary */}
      <PlaybookClient data={sortedInsightsArticles} />
      <ArticleIndex posts={sortedInsightsArticles} />
    </div>
  );
}
