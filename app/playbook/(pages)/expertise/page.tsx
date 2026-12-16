import { JsonLd } from '@/src/components/Services/JsonLd';
import {
  generateBreadcrumbSchema,
  playbookTrail,
} from '@/src/utils/breadcrumbSchema';
import { ArticleIndex } from '@/src/components/PlaybookClient/ArticleIndex';
import { PlaybookClient } from '@/src/components/PlaybookClient/PlaybookClient';
import { contentTrimming } from '@/src/utils/contentTrimming';
import { MenuItems } from '@/src/utils/enums';
import { getExpertiseMetadata } from '@/src/utils/getExpertiseMetadata';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { postsSorting } from '@/src/utils/postsSorting';
import { Seo } from '@/src/utils/Seo/Seo';

const title = pageMetadata.expertise.title;
const description = contentTrimming(pageMetadata.expertise.description, 155);

export async function generateMetadata() {
  return Seo({
    title,
    description,
    alternatesTitle: 'The BrightByte Expertise',
    rssPath: `${MenuItems.PLAYBOOK.toLowerCase()}/expertise/rss.xml`,
    ogUrlPath: `${MenuItems.PLAYBOOK.toLowerCase()}/expertise`,
    ogType: 'article',
  });
}

const expertiseArticles = getExpertiseMetadata();
const sortedExpertiseArticles = postsSorting(expertiseArticles);

export default function ExpertisePage() {
  return (
    <div className='w-full'>
      <JsonLd
        schemas={[generateBreadcrumbSchema(playbookTrail('expertise'))]}
      />
      {/* No Suspense: the filters read the URL in their own boundary */}
      <PlaybookClient data={sortedExpertiseArticles} />
      <ArticleIndex posts={sortedExpertiseArticles} />
    </div>
  );
}
