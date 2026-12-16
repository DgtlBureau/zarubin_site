import { JsonLd } from '@/src/components/Services/JsonLd';
import { ManagedItLocalPage } from '@/src/components/Services/ManagedItLocalPage';
import {
  MANAGED_IT_PRICE_FROM,
  managedItMeta,
  managedItScope,
} from '@/src/data/services/managedIt';
import {
  MANAGED_IT_HUB,
  findLocalPage,
  localPagePath,
  managedItLocalPages,
} from '@/src/data/services/managedItLocal';
import { MANAGED_IT_LOCAL_SLUGS } from '@/src/data/services/managedItLocalSlugs';
import { generateLocalBusinessSchema } from '@/src/utils/organizationSchema';
import { SHARE_IMAGES } from '@/src/utils/openGraphParams';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateServicePageSchemas } from '@/src/utils/serviceSchema';
import { notFound } from 'next/navigation';

// City and industry pages of managed IT: /managed-it/anaheim,
// /managed-it/construction and so on. Only the slugs listed in the data file
// exist; any other address is a 404.
export const dynamicParams = false;

export const generateStaticParams = () => {
  // The slug list and the page content are two files: fail the build when
  // they disagree, so a page cannot silently drop out
  const missing = MANAGED_IT_LOCAL_SLUGS.filter((slug) => !findLocalPage(slug));
  if (
    missing.length ||
    managedItLocalPages.length !== MANAGED_IT_LOCAL_SLUGS.length
  ) {
    throw new Error(
      `managedItLocal.ts and managedItLocalSlugs.ts disagree: ${missing.join(', ') || 'extra page'}`,
    );
  }
  return MANAGED_IT_LOCAL_SLUGS.map((slug) => ({ slug }));
};

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const page = findLocalPage((await params).slug);
  if (!page) return {};

  const path = localPagePath(page.slug).slice(1);
  return Seo({
    shareImage: SHARE_IMAGES.managedIt,
    title: page.title,
    description: page.description,
    canonicalPath: path,
    ogUrlPath: path,
  });
}

export default async function ManagedItLocal({ params }: Props) {
  const page = findLocalPage((await params).slug);
  if (!page) notFound();

  const schemas = [
    generateLocalBusinessSchema(),
    ...generateServicePageSchemas({
      meta: {
        slug: localPagePath(page.slug).slice(1),
        pageName: page.pageName,
        description: page.description,
      },
      parent: { ...managedItMeta, crumb: MANAGED_IT_HUB.label },
      city: page.kind === 'city' ? page.city : undefined,
      audience: page.kind === 'industry' ? page.audienceName : undefined,
      serviceType: 'Managed IT services',
      offers:
        page.kind === 'industry'
          ? page.scope.cards.map(
              (card) => `${page.name} IT support: ${card.title.toLowerCase()}`,
            )
          : managedItScope.map((card) => card.title),
      faq: page.faq,
      priceFrom: MANAGED_IT_PRICE_FROM,
    }),
  ];

  return (
    <>
      <JsonLd schemas={schemas} />
      <ManagedItLocalPage page={page} />
    </>
  );
}
