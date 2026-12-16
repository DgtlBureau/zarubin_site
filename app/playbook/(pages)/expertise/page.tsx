import { ArticleIndex } from '@/src/components/PlaybookClient/ArticleIndex';
import { PlaybookClient } from '@/src/components/PlaybookClient/PlaybookClient';
import { contentTrimming } from '@/src/utils/contentTrimming';
import { MenuItems } from '@/src/utils/enums';
import { getExpertiseMetadata } from '@/src/utils/getExpertiseMetadata';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { postsSorting } from '@/src/utils/postsSorting';
import { Seo } from '@/src/utils/Seo/Seo';
import { Suspense } from 'react';

const title = pageMetadata.expertise.title;
const description = contentTrimming(pageMetadata.expertise.description, 155);
const keywords = pageMetadata.expertise.keywords;

export async function generateMetadata() {
  return Seo({
    title,
    description,
    alternatesTitle: 'The BrightByte Expertise',
    rssPath: `${MenuItems.PLAYBOOK.toLowerCase()}/expertise/rss.xml`,
    keywords,
    ogUrlPath: `${MenuItems.PLAYBOOK.toLowerCase()}/expertise`,
    ogType: 'article',
  });
}

const expertiseArticles = getExpertiseMetadata();
const sortedExpertiseArticles = postsSorting(expertiseArticles);

export default function ExpertisePage() {
  return (
    <div className='w-full'>
      <Suspense fallback={<div className='h-screen w-full bg-white'></div>}>
        <PlaybookClient data={sortedExpertiseArticles} />
      </Suspense>
      <ArticleIndex posts={sortedExpertiseArticles} />
    </div>
  );
}
