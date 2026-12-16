import { Hero } from '@/src/components/BusinessObjectives/SingleCasePage/Hero/Hero';
import { ContactForm } from '@/src/components/Main/ContactForm/ContactForm';
import { Insights } from '@/src/components/Main/Insights/Insights';
import { Container } from '@/src/components/shared/Container/Container';
import { ScrollAnimationWrapper } from '@/src/components/shared/ScrollAminationWrapper/ScrollAnimationWrapper';
import { Section } from '@/src/components/shared/Section/Section';
import {
  BASE_URL,
  SEO_DESCRIPTION_SIZE,
  SEO_TITLE_SIZE,
  SITE_NAME,
} from '@/src/utils/alias';
import { contentTrimming } from '@/src/utils/contentTrimming';
import {
  InstrumentIcons,
  InstrumentKey,
} from '@/src/utils/DataLayers/InstrumentsIcon';
import { visibleCaseSections } from '@/src/lib/caseSections/caseSections.mjs';
import { MenuItems } from '@/src/utils/enums';
import { getCaseMetadata } from '@/src/utils/getCaseMetadata';
import { openGraphImage } from '@/src/utils/openGraphParams';
import fs from 'fs';
import matter from 'gray-matter';
import Markdown from 'markdown-to-jsx';
import Image from 'next/image';
import NotFoundPage from '../not-found';
import styles from './Case.module.css';

const getCaseContent = (slug: string) => {
  const folder = 'src/cases/';
  const file = folder + `${slug}.md`;

  try {
    const content = fs.readFileSync(file, 'utf8');
    const matterResult = matter(content);
    return matterResult;
  } catch (error) {
    return null;
  }
};

export const generateStaticParams = async () => {
  const posts = getCaseMetadata('src/cases');
  return posts.map((post) => ({ slug: post.slug }));
};

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const post = getCaseContent(params.slug);

  if (!post) {
    return {
      title: 'Page Not Found',
      description: 'This page does not exist',
    };
  }
  const title = contentTrimming(post.data.title, SEO_TITLE_SIZE);
  const description = contentTrimming(
    post.data.description,
    SEO_DESCRIPTION_SIZE,
  );
  const slug = params.slug;

  return {
    title,
    description,
    alternates: {
      canonical: `${BASE_URL}/${MenuItems.CASES.toLowerCase()}/${slug}`,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: SITE_NAME,
      ...openGraphImage(),
      title,
      description,
      url: `${BASE_URL}/${MenuItems.CASES.toLowerCase()}/${slug}`,
    },
  };
}

export default async function CasePage(props: {
  params: Promise<{ slug: string }>;
}) {
  const slug = (await props.params).slug;
  const post = getCaseContent(slug);

  if (!post) {
    return <NotFoundPage slug={slug} />;
  }

  const {
    industries,
    title,
    tag,
    images,
    instruments,
    type,
    link,
    description,
    metriks,
  } = post.data;

  const Instruments = ({ instruments }: { instruments: InstrumentKey[] }) => {
    return (
      <div className='flex gap-6'>
        {instruments.map((item) => {
          const iconData = InstrumentIcons[item];

          if (!iconData || !iconData.icon) {
            return null;
          }

          const { icon: Icon, name } = iconData;

          return (
            <div
              key={item}
              title={name}
              className='flex items-center gap-[4px]'
            >
              <Icon width={30} height={30} />{' '}
              <span className='font-inter text-[14px] font-semibold'>
                {name}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const hashtagRegex = /#[A-Za-z_]+/g;
  const regexFont = /<font color='(.+?)'>(.+?)<\/font>/g;
  const regexImage = /!\[[^\]]*\]\((.*?)\s*("(?:.*[^"])")?\s*\)/g;

  const extractedHashtags = post.content.match(hashtagRegex) ?? [];

  const allPosts = post.content.replace(regexFont, () => {
    const tags = extractedHashtags
      .map((hashtag) => {
        const tag = hashtag.split('#');
        return `<li class="${styles.tagItem}">
                  <span class="${styles.tag}">${tag[1]}</span>
                </li>`;
      })
      .join('');

    return `<ul class="${styles.tagList}">${tags}</ul>`;
  });

  // Images are shown in the right column, so they are cut from the text.
  const sections = visibleCaseSections(allPosts, description).map((section) =>
    section.markdown.replace(regexImage, '').replace(/(^[ \t]*\n)/gm, ''),
  );

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description: description,
    url: `${BASE_URL}/${MenuItems.CASES.toLowerCase()}/${slug}`,
    author: {
      '@type': 'Organization',
      name: 'The BrightByte',
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'The BrightByte',
      url: BASE_URL,
    },
    keywords: industries?.join(', ') || '',
  };

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema),
        }}
      />
      <Section id='hero' className='relative py-0 tablet:py-0 desktop:pb-0'>
        <Container className='flex flex-col gap-[12px]'>
          <Hero
            title={title}
            tag={tag}
            industries={industries}
            type={type}
            link={link}
          />
        </Container>
      </Section>
      <Section light>
        <Container className='grid grid-cols-1 gap-[40px] desktop:grid-cols-2'>
          <div className='flex flex-col gap-[30px]'>
            <ScrollAnimationWrapper showOnLoad>
              <div className='flex flex-col gap-[16px]'>
                <p className='font-unbound text-[14px] text-teal-400'>
                  {metriks}
                </p>
                <Instruments instruments={instruments} />
              </div>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper showOnLoad>
              <p className='font-inter text-[16px] text-text-dark'>
                {description}
              </p>
            </ScrollAnimationWrapper>
            <ScrollAnimationWrapper
              showOnLoad={true}
              className='flex flex-col gap-[40px]'
            >
              {sections.map((section, index) => (
                <Markdown
                  key={index}
                  className={`${styles.markdown} flex w-full flex-col gap-[20px] font-inter`}
                >
                  {section}
                </Markdown>
              ))}
            </ScrollAnimationWrapper>
          </div>
          <div className='flex flex-col gap-[40px]'>
            <ScrollAnimationWrapper showOnLoad={true}>
              {images.map((image: string, idx: number) => (
                <Image
                  key={idx}
                  src={image}
                  width={700}
                  height={900}
                  quality={80}
                  // Full container width; right column of two from desktop
                  sizes='(min-width: 1440px) 48vw, (min-width: 1200px) 97vw, (min-width: 768px) 728px, 100vw'
                  alt={`${slug} project image`}
                  className='h-[auto] w-full'
                />
              ))}
            </ScrollAnimationWrapper>
          </div>
        </Container>
      </Section>
      <Section id='insights' className='py-0 tablet:py-0 desktop:py-0'>
        <ScrollAnimationWrapper>
          <Insights />
        </ScrollAnimationWrapper>
      </Section>{' '}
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
