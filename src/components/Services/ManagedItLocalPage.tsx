import { PRICE_ID, REQUEST_ID } from '@/src/data/services/anchors';
import {
  managedItIntegrations,
  managedItMeta,
  managedItOnboarding,
} from '@/src/data/services/managedIt';
import {
  MANAGED_IT_HUB,
  localPageLinks,
} from '@/src/data/services/managedItLocal';
import {
  CityPage,
  IndustryPage,
  ManagedItLocalPage as LocalPage,
} from '@/src/data/services/types';
import Link from 'next/link';
import { CityQuote } from './CityQuote';
import { ManagedItPrice } from './ManagedItPrice';
import { PriceCovers } from './PriceCovers';
import {
  CardGrid,
  CtaBand,
  Faq,
  KeyFacts,
  LinkCards,
  LocalContacts,
  RequestButton,
  ServiceBlock,
  ServiceHero,
  Split,
  Steps,
  TEXT,
  TEXT_LINK,
} from './ServiceBlocks';
import { ServiceLeadForm } from './ServiceLeadForm';
import { SupportFlow } from './SupportFlow';

// One template for the city and industry pages under /managed-it. The two
// kinds share the hero and the links to other pages; city pages show the
// service and the price as pictures, industry pages go into the details. Content: src/data/services/managedItLocal.ts

/** Last line under the questions: a way to ask one more. */
const AskUs = () => (
  <p className={`mt-[28px] ${TEXT}`}>
    Have a question that is not answered here?{' '}
    <a href={`#${REQUEST_ID}`} className={TEXT_LINK}>
      Send it to us
    </a>
    .
  </p>
);

const CityBlocks = ({ page }: { page: CityPage }) => (
  <>
    <ServiceBlock title='How the support works'>
      <SupportFlow page={page} />
    </ServiceBlock>

    <CityQuote name={page.name} slug={page.slug} form={page.form} />
    <PriceCovers note={page.priceNote} />

    <ServiceBlock
      title={page.audience.title}
      intro={page.audience.intro}
      tinted
    >
      <CardGrid cards={page.audience.cards} onTint />
    </ServiceBlock>

    <ServiceBlock title={page.coverage.title}>
      <Split content={page.coverage} />
    </ServiceBlock>

    <ServiceBlock title={`Questions about IT support in ${page.name}`} tinted>
      <div className='grid grid-cols-1 items-start gap-[36px] laptop:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] laptop:gap-[72px]'>
        <Faq items={page.faq} />
        <div className='h-fit rounded-[16px] bg-white p-[24px] tablet:p-[32px]'>
          <p className='font-inter text-[19px] font-semibold leading-[1.35] text-text-dark tablet:text-[21px]'>
            Ask us anything else by phone or through the form.
          </p>
          <div className='mt-[16px]'>
            <LocalContacts />
          </div>
          <RequestButton label={page.hero.cta} />
        </div>
      </div>
    </ServiceBlock>
  </>
);

const IndustryBlocks = ({ page }: { page: IndustryPage }) => (
  <>
    <ServiceBlock title={page.glanceTitle}>
      <KeyFacts facts={page.glance} />
    </ServiceBlock>

    <ServiceBlock
      title={page.problems.title}
      intro={page.problems.intro}
      tinted
    >
      <CardGrid cards={page.problems.cards} onTint />
    </ServiceBlock>

    <ServiceBlock title={page.scope.title} intro={page.scope.intro}>
      <CardGrid cards={page.scope.cards} />
    </ServiceBlock>

    <CtaBand {...page.cta} />

    <ServiceBlock title={page.integrations.title} tinted>
      <Split content={page.integrations}>
        <div className='mt-[8px] flex flex-col gap-[10px]'>
          <Link href={managedItIntegrations.link.href} className={TEXT_LINK}>
            {managedItIntegrations.link.label} &rarr;
          </Link>
          {page.caseLink && (
            <Link href={page.caseLink.href} className={TEXT_LINK}>
              {page.caseLink.label} &rarr;
            </Link>
          )}
        </div>
      </Split>
    </ServiceBlock>

    <ServiceBlock title={page.special.title}>
      <Split content={page.special} />
    </ServiceBlock>

    <ServiceBlock title='How we take over your IT' tinted>
      <Steps steps={managedItOnboarding} />
    </ServiceBlock>

    <ServiceBlock title='Price' id={PRICE_ID}>
      <ManagedItPrice compact />
      <RequestButton label={page.cta.button} />
    </ServiceBlock>

    <ServiceBlock title='Questions and answers' tinted>
      <Faq items={page.faq} />
      <AskUs />
      <div className='mt-[12px]'>
        <LocalContacts />
      </div>
    </ServiceBlock>
  </>
);

export const ManagedItLocalPage = ({ page }: { page: LocalPage }) => (
  <>
    <ServiceHero content={page.hero} parent={MANAGED_IT_HUB} />

    {page.kind === 'city' ? (
      <CityBlocks page={page} />
    ) : (
      <IndustryBlocks page={page} />
    )}

    <ServiceBlock title={page.relatedTitle}>
      <LinkCards
        links={localPageLinks(page.related)}
        namesOnly={page.kind === 'city'}
      />
      <Link
        href={MANAGED_IT_HUB.href}
        className={`mt-[28px] inline-block ${TEXT_LINK}`}
      >
        Everything our managed IT services cover &rarr;
      </Link>
    </ServiceBlock>

    {/* City pages have the form next to the price calculator */}
    {page.kind === 'industry' && (
      <ServiceLeadForm
        slug={managedItMeta.slug}
        serviceName={`${managedItMeta.serviceName}, ${page.name}`}
        subPage={page.slug}
        content={page.form}
      />
    )}
  </>
);
