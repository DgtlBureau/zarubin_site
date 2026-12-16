import { Cases } from '@/src/components/BusinessObjectives/Cases/Cases';
import { Hero } from '@/src/components/BusinessObjectives/Hero/Hero';
import { ContactForm } from '@/src/components/Main/ContactForm/ContactForm';
import { Container } from '@/src/components/shared/Container/Container';
import { ScrollAnimationWrapper } from '@/src/components/shared/ScrollAminationWrapper/ScrollAnimationWrapper';
import { Section } from '@/src/components/shared/Section/Section';
import { JsonLd } from '@/src/components/Services/JsonLd';
import { parseArticleDate } from '@/src/lib/articleDates/articleDates.mjs';
import { BASE_URL, SEO_DESCRIPTION_SIZE } from '@/src/utils/alias';
import {
  generateBreadcrumbSchema,
  HOME_CRUMB,
} from '@/src/utils/breadcrumbSchema';
import {
  CASES_PATH,
  casePath,
  caseShareImage,
  orderCases,
} from '@/src/utils/caseSeo';
import { contentTrimming } from '@/src/utils/contentTrimming';
import { MenuItems } from '@/src/utils/enums';
import { generateCollectionPageSchema } from '@/src/utils/faqSchema';
import { getCaseMetadata } from '@/src/utils/getCaseMetadata';
import { pageMetadata } from '@/src/utils/pageMetadata';
import { SHARE_IMAGES } from '@/src/utils/openGraphParams';
import { Seo } from '@/src/utils/Seo/Seo';
import dynamic from 'next/dynamic';
import Image from 'next/image';

const DynamicInsights = dynamic(() =>
  import('@/src/components/Main/Insights/Insights').then((mod) => mod.Insights),
);

const CASES_H1 = 'Custom software we have built';
const title = pageMetadata.solutions.title;
const description = contentTrimming(
  pageMetadata.solutions.description,
  SEO_DESCRIPTION_SIZE,
);

export async function generateMetadata() {
  return Seo({
    title,
    description,
    shareImage: SHARE_IMAGES.customSoftware,
    ogUrlPath: MenuItems.CASES.toLowerCase(),
  });
}

export default async function BusinessObjectivesPage() {
  const sortedCases = orderCases(getCaseMetadata('src/cases'));
  const collectionSchema = generateCollectionPageSchema({
    name: CASES_H1,
    description,
    url: `${BASE_URL}${CASES_PATH}`,
    items: sortedCases.map((item) => ({
      title: item.title,
      description: item.description,
      url: `${BASE_URL}${casePath(item.slug)}`,
      datePublished: parseArticleDate(item.date) ?? undefined,
      image: caseShareImage(item).url,
    })),
  });

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: collectionSchema }}
      />
      <JsonLd
        schemas={[
          generateBreadcrumbSchema([
            HOME_CRUMB,
            { name: MenuItems.CASES, item: CASES_PATH },
          ]),
        ]}
      />
      <Section id='hero' className='relative py-0 tablet:py-0 desktop:pb-0'>
        <Container>
          <Hero title={CASES_H1} />
        </Container>
      </Section>
      <Section className='!pt-0'>
        <Container>
          {/* No Suspense here: it made the grid stream in after first paint.
              The ?industry= bailout has its own boundary inside Cases. */}
          <Cases cases={sortedCases} />
        </Container>
      </Section>
      <Section id='insights'>
        <ScrollAnimationWrapper>
          <DynamicInsights />
        </ScrollAnimationWrapper>
        <div className='absolute inset-0'>
          {/* Full-width band at the top of the section, height from the image's aspect ratio (5760x1767) */}
          <div className='absolute inset-x-0 top-0 aspect-[5760/1767]'>
            <Image
              src='/assets/images/main/insight_bg.webp'
              fill
              sizes='100vw'
              className='object-cover'
              alt='background image'
            />
          </div>
        </div>
      </Section>
      <Section
        id='contacts'
        light
        className='py-[40px] tablet:py-[80px] desktop:py-[80px]'
      >
        <Container>
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}
