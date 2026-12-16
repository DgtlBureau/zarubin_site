import { getExpertiseMetadata } from '@/src/utils/getExpertiseMetadata';
import { getInsightsMetadata } from '@/src/utils/getInsightsMetadata';
import { buildArticleFeed, RSS_HEADERS } from '@/src/utils/rssFeed';

export const dynamic = 'force-static';

export async function GET() {
  const xml = buildArticleFeed({
    title: 'The BrightByte Expertise and Insights',
    description: 'Latest expertise and insights from The BrightByte',
    feedPath: '/rss.xml',
    articles: [
      ...getExpertiseMetadata().map((post) => ({
        category: 'expertise',
        post,
      })),
      ...getInsightsMetadata().map((post) => ({ category: 'insights', post })),
    ],
  });

  return new Response(xml, { headers: RSS_HEADERS });
}
