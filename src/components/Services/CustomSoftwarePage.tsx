import {
  customSoftwareCases,
  customSoftwareFaq,
  customSoftwareForm,
  customSoftwareHero,
  customSoftwareIndustries,
  customSoftwareLocal,
  customSoftwareMeta,
  customSoftwarePayment,
  customSoftwareProcess,
  customSoftwareTasks,
  customSoftwareTestimonials,
} from '@/src/data/services/customSoftware';
import { getPublicImageAspect } from '@/src/utils/publicImageSize';
import Link from 'next/link';
import { FeaturedCaseCard } from '../Main/FeaturedCases/FeaturedCaseCard';
import { FEATURED_CASES } from '../Main/FeaturedCases/FeaturedCases';
import {
  CardGrid,
  Faq,
  LocalContacts,
  ServiceBlock,
  ServiceHero,
  Steps,
  Testimonials,
} from './ServiceBlocks';
import { ServiceLeadForm } from './ServiceLeadForm';

const TEXT =
  'font-inter text-[16px] leading-[1.6] text-text-dark/70 tablet:text-[17px]';
const LINK =
  'font-inter text-[16px] font-semibold text-main-blue underline-offset-4 hover:underline';

// Non-sports cases in the order of the brief: field service, fintech, biotech.
const CASE_ORDER = ['personiway', 'jedipay', 'regfo'];
const cases = CASE_ORDER.map((slug) =>
  FEATURED_CASES.find((item) => item.slug === slug),
).filter((item) => item !== undefined);

export const CustomSoftwarePage = () => (
  <>
    <ServiceHero content={customSoftwareHero} />

    <ServiceBlock title='What we build'>
      <CardGrid cards={customSoftwareTasks} />
    </ServiceBlock>

    <ServiceBlock
      title='How we work and how long it takes'
      intro='You see a working prototype before you commit to the full project.'
      tinted
    >
      <Steps steps={customSoftwareProcess} />
    </ServiceBlock>

    <ServiceBlock
      title={customSoftwareCases.title}
      intro={customSoftwareCases.text}
    >
      <div className='grid grid-cols-1 gap-[24px] tablet:grid-cols-2 desktop:grid-cols-3'>
        {cases.map((item) => (
          <FeaturedCaseCard
            key={item.slug}
            data={item}
            bannerAspect={getPublicImageAspect(item.bannerImage)}
          />
        ))}
      </div>
      <Link href='/cases' className={`mt-[24px] inline-block ${LINK}`}>
        All cases &rarr;
      </Link>
    </ServiceBlock>

    <ServiceBlock title={customSoftwareIndustries.title} tinted>
      <CardGrid onTint columns={4} cards={customSoftwareIndustries.cards} />
      <h3 className='mt-[32px] font-inter text-[13px] font-semibold uppercase tracking-[0.1em] text-text-dark/60'>
        {customSoftwareIndustries.stackTitle}
      </h3>
      <ul className='mt-[14px] flex flex-wrap gap-[10px]'>
        {customSoftwareIndustries.stack.map((item) => (
          <li
            key={item}
            className='rounded-full border border-text-dark/15 bg-white px-[16px] py-[7px] font-inter text-[15px] text-text-dark'
          >
            {item}
          </li>
        ))}
      </ul>
    </ServiceBlock>

    <ServiceBlock title={customSoftwarePayment.title}>
      <CardGrid columns={2} cards={customSoftwarePayment.models} />
      <p className={`mt-[24px] ${TEXT}`}>{customSoftwarePayment.note}</p>
    </ServiceBlock>

    <ServiceBlock title={customSoftwareTestimonials.title} tinted>
      <Testimonials ids={customSoftwareTestimonials.ids} />
    </ServiceBlock>

    <ServiceBlock title={customSoftwareLocal.title}>
      <p className={`max-w-[820px] ${TEXT}`}>{customSoftwareLocal.text}</p>
      <Link
        href={customSoftwareLocal.link.href}
        className={`mt-[16px] inline-block ${LINK}`}
      >
        {customSoftwareLocal.link.label} &rarr;
      </Link>
    </ServiceBlock>

    <ServiceBlock title='Questions and answers' tinted>
      <Faq items={customSoftwareFaq} />
      <div className='mt-[28px]'>
        <LocalContacts />
      </div>
    </ServiceBlock>

    <ServiceLeadForm
      slug={customSoftwareMeta.slug}
      serviceName={customSoftwareMeta.serviceName}
      content={customSoftwareForm}
    />
  </>
);
