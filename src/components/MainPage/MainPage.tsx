import {
  homeFaq,
  homeForm,
  homeFormChoices,
  homeIndustries,
  homeManagedIt,
  homeOneCompany,
  homeSoftware,
  homeStart,
  homeTestimonials,
} from '@/src/data/home';
import { customSoftwareProcess } from '@/src/data/services/customSoftware';
import { managedItOnboarding } from '@/src/data/services/managedIt';
import { ServiceStep } from '@/src/data/services/types';
import Link from 'next/link';
import {
  CardGrid,
  Faq,
  LinkCards,
  LocalContacts,
  ServiceBlock,
  Split,
  TEXT_LINK,
  Testimonials,
} from '../Services/ServiceBlocks';
import { ServiceLeadForm } from '../Services/ServiceLeadForm';
import { SoftwareCases } from '../Services/SoftwareCases';
import { HomeHero } from './HomeHero';

const BlockLinks = ({
  links,
}: {
  links: { href: string; label: string }[];
}) => (
  <div className='mt-[28px] flex flex-wrap gap-x-[32px] gap-y-[12px]'>
    {links.map((link) => (
      <Link key={link.href} href={link.href} className={TEXT_LINK}>
        {link.label} &rarr;
      </Link>
    ))}
  </div>
);

/** Steps of one service as a numbered column, two of them stand side by side. */
const StartTrack = ({
  title,
  steps,
}: {
  title: string;
  steps: ServiceStep[];
}) => (
  <div className='rounded-[16px] border border-text-dark/10 bg-card-bg p-[24px] tablet:p-[32px]'>
    <h3 className='font-inter text-[20px] font-semibold leading-[1.25] text-text-dark tablet:text-[24px]'>
      {title}
    </h3>
    <ol className='mt-[20px] flex flex-col gap-[18px]'>
      {steps.map((step, idx) => (
        <li key={step.title} className='flex gap-[16px]'>
          <span
            aria-hidden='true'
            className='flex h-[32px] w-[32px] shrink-0 items-center justify-center rounded-full bg-main-blue font-inter text-[15px] font-semibold text-white'
          >
            {idx + 1}
          </span>
          <div className='pt-[4px]'>
            <h4 className='inline font-inter text-[17px] font-semibold leading-[1.35] text-text-dark'>
              {step.title}
            </h4>{' '}
            {step.detail && (
              <span className='ml-[6px] font-inter text-[15px] font-medium text-text-dark/60'>
                {step.detail}
              </span>
            )}
            <p className='mt-[4px] font-inter text-[15px] leading-[1.55] text-text-dark/70 tablet:text-[16px]'>
              {step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  </div>
);

export const MainPageComponent = () => (
  <>
    <HomeHero />

    <ServiceBlock title={homeOneCompany.title}>
      <Split content={homeOneCompany} />
    </ServiceBlock>

    <ServiceBlock
      title={homeManagedIt.title}
      intro={homeManagedIt.intro}
      tinted
    >
      <CardGrid cards={homeManagedIt.cards} columns={2} onTint />
      <BlockLinks links={homeManagedIt.links} />
    </ServiceBlock>

    <ServiceBlock title={homeSoftware.title} intro={homeSoftware.intro}>
      <CardGrid cards={homeSoftware.cards} columns={2} />
      <h3 className='mb-[20px] mt-[40px] font-inter text-[20px] font-semibold leading-[1.25] text-text-dark tablet:text-[24px]'>
        {homeSoftware.casesTitle}
      </h3>
      <SoftwareCases />
      <BlockLinks links={homeSoftware.links} />
    </ServiceBlock>

    <ServiceBlock
      title={homeIndustries.title}
      intro={homeIndustries.intro}
      tinted
    >
      <LinkCards links={homeIndustries.links} onTint />
    </ServiceBlock>

    <ServiceBlock title={homeStart.title} intro={homeStart.intro}>
      <div className='grid grid-cols-1 gap-[16px] laptop:grid-cols-2 laptop:gap-[24px]'>
        <StartTrack title={homeStart.managedIt} steps={managedItOnboarding} />
        <StartTrack title={homeStart.software} steps={customSoftwareProcess} />
      </div>
    </ServiceBlock>

    <ServiceBlock title={homeTestimonials.title} tinted>
      <Testimonials ids={homeTestimonials.ids} note={homeTestimonials.note} />
    </ServiceBlock>

    <ServiceBlock title='Questions and answers'>
      <Faq items={homeFaq} />
      <div className='mt-[28px]'>
        <LocalContacts />
      </div>
    </ServiceBlock>

    <ServiceLeadForm choices={homeFormChoices} content={homeForm} />
  </>
);
