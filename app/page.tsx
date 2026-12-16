import { MainPageComponent } from '@/src/components/MainPage/MainPage';
import { JsonLd } from '@/src/components/Services/JsonLd';
import { homeFaq } from '@/src/data/home';
import {
  generateLocalBusinessSchema,
  generateOrganizationSchema,
  generateWebSiteSchema,
} from '@/src/utils/organizationSchema';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { SHARE_IMAGES } from '@/src/utils/openGraphParams';
import { Seo } from '@/src/utils/Seo/Seo';
import { generateFaqSchema } from '@/src/utils/serviceSchema';

export async function generateMetadata() {
  return Seo({
    shareImage: SHARE_IMAGES.general,
    title: pageMetadata.main.title,
    description: pageMetadata.main.description,
    canonicalPath: '',
    ogUrlPath: '',
  });
}

export default function Home() {
  return (
    <>
      <JsonLd
        schemas={[
          generateWebSiteSchema(),
          generateOrganizationSchema(),
          generateLocalBusinessSchema(),
          generateFaqSchema(homeFaq),
        ]}
      />
      <MainPageComponent />
    </>
  );
}
