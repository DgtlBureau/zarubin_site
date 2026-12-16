import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import { getArticleDates } from './src/lib/articleDates/articleDates.mjs';

const config = {
  siteUrl: 'https://thebrightbyte.com',
  generateSitemap: true,
  outDir: './out',
  generateIndexSitemap: false,
  generateRobotsTxt: true,
  changefreq: 'daily',
  priority: 1.0,
  sitemapSize: 5000,
  // No build-time lastmod: articles get theirs from frontmatter below, and
  // other pages have no reliable source, so they go without one.
  autoLastmod: false,
  additionalPaths: async () => {
    const staticPages = [
      '/',
      '/comparison',
      '/managed-it',
      '/custom-software-development',
      '/playbook',
      '/playbook/expertise',
      '/playbook/insights',
      '/cases',
      '/policy',
      '/investments',
      '/brief',
      '/bonuses',
    ];

    const getAllMarkdownFiles = (dirPath, arrayOfFiles = []) => {
      const files = fs.readdirSync(dirPath);

      files.forEach((file) => {
        const filePath = path.join(dirPath, file);
        if (fs.statSync(filePath).isDirectory()) {
          arrayOfFiles = getAllMarkdownFiles(filePath, arrayOfFiles);
        } else if (file.endsWith('.md')) {
          arrayOfFiles.push(filePath);
        }
      });

      return arrayOfFiles;
    };

    // Article URL with lastmod from frontmatter (`updated`, else `date`)
    const articlePath = (category, file) => {
      const { modified } = getArticleDates(
        matter(fs.readFileSync(file, 'utf8')).data,
      );
      return {
        loc: `/playbook/${category}/${path.basename(file, '.md')}`,
        ...(modified ? { lastmod: modified } : {}),
      };
    };

    const expertiseDir = path.join(process.cwd(), 'src/playbook/expertise');
    const expertiseFiles = getAllMarkdownFiles(expertiseDir);

    const dynamicExpertisePages = expertiseFiles.map((file) =>
      articlePath('expertise', file),
    );

    const blogDir = path.join(process.cwd(), 'src/playbook/insights');
    const blogFiles = getAllMarkdownFiles(blogDir);

    const dynamicBlogPages = blogFiles.map((file) =>
      articlePath('insights', file),
    );

    const solutionsDir = path.join(process.cwd(), 'src/cases');
    const solutionsFiles = getAllMarkdownFiles(solutionsDir);

    const dynamicSolutionsPages = solutionsFiles.map((file) => {
      const fileName = path.basename(file, '.md');
      return `/cases/${fileName}`;
    });

    // Revanta URLs come from the single source of truth in src/data/revanta/routes.ts
    const revantaRoutes = fs.readFileSync(
      path.join(process.cwd(), 'src/data/revanta/routes.ts'),
      'utf8',
    );
    const revantaPages = [
      '/revanta',
      ...[...revantaRoutes.matchAll(/slug: '([^']+)'/g)].map(
        ([, slug]) => `/revanta/${slug}`,
      ),
    ];

    // City and industry pages of managed IT, slugs from the plain list
    const managedItLocal = fs.readFileSync(
      path.join(process.cwd(), 'src/data/services/managedItLocalSlugs.ts'),
      'utf8',
    );
    const slugList = managedItLocal.match(
      /MANAGED_IT_LOCAL_SLUGS = \[([^\]]*)\]/,
    );
    const managedItLocalPages = [
      ...(slugList?.[1] ?? '').matchAll(/'([a-z0-9-]+)'/g),
    ].map(([, slug]) => `/managed-it/${slug}`);
    if (managedItLocalPages.length === 0) {
      throw new Error('No managed IT local pages found for the sitemap');
    }

    const allPaths = [
      ...managedItLocalPages.map((loc) => ({
        loc,
        changefreq: 'weekly',
        priority: 0.8,
      })),
      ...revantaPages.map((loc) => ({
        loc,
        changefreq: 'weekly',
        priority: 0.9,
      })),
      ...staticPages.map((loc) => ({
        loc,
        changefreq: 'daily',
        priority: 1.0,
      })),
      ...dynamicExpertisePages.map((page) => ({
        ...page,
        changefreq: 'daily',
        priority: 0.8,
      })),
      ...dynamicBlogPages.map((page) => ({
        ...page,
        changefreq: 'daily',
        priority: 0.8,
      })),
      ...dynamicSolutionsPages.map((loc) => ({
        loc,
        changefreq: 'daily',
        priority: 0.8,
      })),
    ];

    return allPaths;
  },

  exclude: [
    '/_next/*',
    '/tpost/*',
    '/products/*',
    '/services/*',
    '/search/*',
    '/lander/*',
    '/collections/*',
    '/main/*',
    '/about',
    '*.md',
    '/solutions',
    '/404',
    '*.xml',
    '/thank-you',
  ],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/*.js',
          '/*.css',
          '/_next/static/media/*',
          '*tag=*',
          '*sub-category=*',
        ],
        disallow: [
          '/_next/data/*',
          '/_next/image*',
          '/search/*',
          '*?pr_prod_strat=',
          '*?target_origin=',
          '/account/',
          '*.md',
          '/main/',
          '/*?target_origin=',
          '/*checkout_version=',
        ],
      },

      // AI crawlers — explicitly allowed for AEO visibility
      { userAgent: 'GPTBot', allow: '/' },
      { userAgent: 'ChatGPT-User', allow: '/' },
      { userAgent: 'OAI-SearchBot', allow: '/' },
      { userAgent: 'Perplexity-User', allow: '/' },
      { userAgent: 'ClaudeBot', allow: '/' },
      { userAgent: 'Claude-Web', allow: '/' },
      { userAgent: 'anthropic-ai', allow: '/' },
      { userAgent: 'PerplexityBot', allow: '/' },
      { userAgent: 'Google-Extended', allow: '/' },
      { userAgent: 'Applebot-Extended', allow: '/' },
      { userAgent: 'cohere-ai', allow: '/' },

      // Social media crawlers
      { userAgent: 'Twitterbot', allow: '/' },
      { userAgent: 'Facebot', allow: '/' },
      { userAgent: 'facebookexternalhit', allow: '/' },
      { userAgent: 'LinkedInBot', allow: '/' },

      // SEO tools — allowed
      { userAgent: 'AhrefsBot', allow: '/' },
      { userAgent: 'SEMrushBot', allow: '/' },
      { userAgent: 'Screaming Frog SEO Spider', allow: '/' },
      { userAgent: 'YandexBot', allow: '/' },
      { userAgent: 'megaindex.com', allow: '/' },

      // Bad bots — blocked
      { userAgent: 'RookeeBot', disallow: '/' },
      { userAgent: 'MJ12bot', disallow: '/' },
      { userAgent: 'DotBot', disallow: '/' },
      { userAgent: 'BLEXBot', disallow: '/' },
      { userAgent: 'PetalBot', disallow: '/' },
      { userAgent: 'DataForSeoBot', disallow: '/' },
    ],
    additionalSitemaps: ['https://thebrightbyte.com/sitemap.xml'],
  },
};

export default config;
