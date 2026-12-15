import { CustomSoftwarePage } from '@/src/components/Services/CustomSoftwarePage';
import { JsonLd } from '@/src/components/Services/JsonLd';
import {
  customSoftwareFaq,
  customSoftwareMeta,
  customSoftwareTasks,
} from '@/src/data/services/customSoftware';
import { generateLocalBusinessSchema } from '@/src/utils/organizationSchema';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateServicePageSchemas } from '@/src/utils/serviceSchema';

export async function generateMetadata() {
  return Seo({
    title: customSoftwareMeta.title,
    description: customSoftwareMeta.description,
    keywords: customSoftwareMeta.keywords,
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
