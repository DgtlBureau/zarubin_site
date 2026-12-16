import { getExpertiseMetadata } from '@/src/utils/getExpertiseMetadata';
import { buildArticleFeed, RSS_HEADERS } from '@/src/utils/rssFeed';

export const dynamic = 'force-static';

export async function GET() {
  const xml = buildArticleFeed({
    title: 'The BrightByte Expertise',
    description: 'Latest expertise from The BrightByte',
    feedPath: '/playbook/expertise/rss.xml',
    articles: getExpertiseMetadata().map((post) => ({
      category: 'expertise',
      post,
    })),
  });

  return new Response(xml, { headers: RSS_HEADERS });
}
