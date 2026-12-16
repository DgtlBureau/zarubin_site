import { getInsightsMetadata } from '@/src/utils/getInsightsMetadata';
import { buildArticleFeed, RSS_HEADERS } from '@/src/utils/rssFeed';

export const dynamic = 'force-static';

export async function GET() {
  const xml = buildArticleFeed({
    title: 'The BrightByte Insights',
    description: 'Latest insights from The BrightByte',
    feedPath: '/playbook/insights/rss.xml',
    articles: getInsightsMetadata().map((post) => ({
      category: 'insights',
      post,
    })),
  });

  return new Response(xml, { headers: RSS_HEADERS });
}
