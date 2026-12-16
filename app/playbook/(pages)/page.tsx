import { JsonLd } from '@/src/components/Services/JsonLd';
import {
  generateBreadcrumbSchema,
  playbookTrail,
} from '@/src/utils/breadcrumbSchema';
import { ArticleIndex } from '@/src/components/PlaybookClient/ArticleIndex';
import { PlaybookClient } from '@/src/components/PlaybookClient/PlaybookClient';
import { SEO_DESCRIPTION_SIZE } from '@/src/utils/alias';
import { contentTrimming } from '@/src/utils/contentTrimming';
import { MenuItems } from '@/src/utils/enums';
import { getAllArticles } from '@/src/utils/getAllArticles';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { Seo } from '@/src/utils/Seo/Seo';

const title = pageMetadata.playbook.title;
const description = contentTrimming(
  pageMetadata.playbook.description,
  SEO_DESCRIPTION_SIZE,
);

export async function generateMetadata() {
  return Seo({
    title,
    description,
    ogUrlPath: `${MenuItems.PLAYBOOK.toLowerCase()}`,
    ogType: 'article',
  });
}

const data = getAllArticles();

export default function PlaybookPage() {
  return (
    <div className='w-full'>
      <JsonLd schemas={[generateBreadcrumbSchema(playbookTrail())]} />
      {/* No Suspense: the filters read the URL in their own boundary */}
      <PlaybookClient data={data} />
      <ArticleIndex posts={data} />
    </div>
  );
}
