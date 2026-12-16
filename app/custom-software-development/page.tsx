import { CustomSoftwarePage } from '@/src/components/Services/CustomSoftwarePage';
import { JsonLd } from '@/src/components/Services/JsonLd';
import {
  customSoftwareFaq,
  customSoftwareMeta,
  customSoftwareTasks,
} from '@/src/data/services/customSoftware';
import { generateLocalBusinessSchema } from '@/src/utils/organizationSchema';
import { SHARE_IMAGES } from '@/src/utils/openGraphParams';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateServicePageSchemas } from '@/src/utils/serviceSchema';

export async function generateMetadata() {
  return Seo({
    shareImage: SHARE_IMAGES.customSoftware,
    title: customSoftwareMeta.title,
    description: customSoftwareMeta.description,
    canonicalPath: customSoftwareMeta.slug,
    ogUrlPath: customSoftwareMeta.slug,
  });
}

export default function CustomSoftwareDevelopment() {
  const schemas = [
    generateLocalBusinessSchema(),
    ...generateServicePageSchemas({
      meta: customSoftwareMeta,
      serviceType: 'Custom software development',
      offers: customSoftwareTasks.map((item) => item.title),
      faq: customSoftwareFaq,
    }),
  ];

  return (
    <>
      <JsonLd schemas={schemas} />
      <CustomSoftwarePage />
    </>
  );
}
