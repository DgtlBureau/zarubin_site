import { JsonLd } from '@/src/components/Services/JsonLd';
import { ManagedItPage } from '@/src/components/Services/ManagedItPage';
import {
  MANAGED_IT_PRICE_FROM,
  managedItFaq,
  managedItMeta,
  managedItScope,
} from '@/src/data/services/managedIt';
import { MANAGED_IT_HUB } from '@/src/data/services/managedItLocal';
import { generateLocalBusinessSchema } from '@/src/utils/organizationSchema';
import { SHARE_IMAGES } from '@/src/utils/openGraphParams';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateServicePageSchemas } from '@/src/utils/serviceSchema';

export async function generateMetadata() {
  return Seo({
    shareImage: SHARE_IMAGES.managedIt,
    title: managedItMeta.title,
    description: managedItMeta.description,
    canonicalPath: managedItMeta.slug,
    ogUrlPath: managedItMeta.slug,
  });
}

export default function ManagedIt() {
  const schemas = [
    generateLocalBusinessSchema(),
    ...generateServicePageSchemas({
      meta: { ...managedItMeta, crumb: MANAGED_IT_HUB.label },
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
