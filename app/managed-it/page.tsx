import { JsonLd } from '@/src/components/Services/JsonLd';
import { ManagedItPage } from '@/src/components/Services/ManagedItPage';
import {
  MANAGED_IT_PRICE_FROM,
  managedItFaq,
  managedItMeta,
  managedItScope,
} from '@/src/data/services/managedIt';
import { generateLocalBusinessSchema } from '@/src/utils/organizationSchema';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateServicePageSchemas } from '@/src/utils/serviceSchema';

export async function generateMetadata() {
  return Seo({
    title: managedItMeta.title,
    description: managedItMeta.description,
    keywords: managedItMeta.keywords,
    canonicalPath: managedItMeta.slug,
    ogUrlPath: managedItMeta.slug,
  });
}

export default function ManagedIt() {
  const schemas = [
    generateLocalBusinessSchema(),
    ...generateServicePageSchemas({
      meta: managedItMeta,
      serviceType: 'Managed IT services',
      offers: managedItScope.map((item) => item.title),
      faq: managedItFaq,
      priceFrom: MANAGED_IT_PRICE_FROM,
    }),
  ];

  return (
    <>
      <JsonLd schemas={schemas} />
      <ManagedItPage />
    </>
  );
}
