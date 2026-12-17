import {
  managedItIntegrations,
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
import { LocalQuote } from './LocalQuote';
import { PriceCovers } from './PriceCovers';
import {
  BlockPhoto,
  CardGrid,
  CheckList,
  Faq,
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
import { SupportFlow } from './SupportFlow';
import { SystemLinks } from './SystemLinks';

// One template for the city and industry pages under /managed-it: the photo,
// the diagram of the service, the price calculator with the form, then the
// blocks of the kind, the questions and the links to other pages.
// Content: src/data/services/managedItLocal.ts

const CityBlocks = ({ page }: { page: CityPage }) => (
  <>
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
  </>
);

const IndustryBlocks = ({ page }: { page: IndustryPage }) => (
  <>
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

    <ServiceBlock title={page.integrations.title} tinted>
      <div className='grid grid-cols-1 gap-[32px] laptop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] laptop:gap-[72px]'>
        <div className='flex flex-col gap-[16px]'>
          {page.integrations.text.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
          <Link href={managedItIntegrations.link.href} className={TEXT_LINK}>
            {managedItIntegrations.link.label} &rarr;
          </Link>
          {page.caseLink && (
            <Link href={page.caseLink.href} className={TEXT_LINK}>
              {page.caseLink.label} &rarr;
            </Link>
          )}
        </div>
        <SystemLinks
          title={managedItIntegrations.listTitle}
          links={page.integrations.links}
        />
      </div>
    </ServiceBlock>

    <ServiceBlock title={page.special.title}>
      <div className='grid grid-cols-1 gap-[32px] laptop:grid-cols-2 laptop:gap-[72px]'>
        <BlockPhoto photo={page.special.photo} />
        <div className='flex flex-col gap-[16px]'>
          {page.special.text.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
          <div className='mt-[12px]'>
            <CheckList
              title={page.special.listTitle}
              items={page.special.items}
            />
          </div>
        </div>
      </div>
    </ServiceBlock>

    <ServiceBlock title='How we take over your IT' tinted>
      <Steps steps={managedItOnboarding} />
    </ServiceBlock>
  </>
);

export const ManagedItLocalPage = ({ page }: { page: LocalPage }) => (
  <>
    <ServiceHero content={page.hero} parent={MANAGED_IT_HUB} />

    <ServiceBlock title='How the support works'>
      <SupportFlow flow={page.flow} />
    </ServiceBlock>

    <LocalQuote name={page.name} slug={page.slug} form={page.form} />
    <PriceCovers note={page.priceNote} />

    {page.kind === 'city' ? (
      <CityBlocks page={page} />
    ) : (
      <IndustryBlocks page={page} />
    )}

    {/* The block before it is white on city pages and gray on industry pages */}
    <ServiceBlock title={page.faqTitle} tinted={page.kind === 'city'}>
      <div className='grid grid-cols-1 items-start gap-[36px] laptop:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] laptop:gap-[72px]'>
        <Faq items={page.faq} />
        <div
          className={`h-fit rounded-[16px] p-[24px] tablet:p-[32px] ${page.kind === 'city' ? 'bg-white' : 'bg-card-bg'}`}
        >
          <p className='font-inter text-[19px] font-semibold leading-[1.35] text-text-dark tablet:text-[21px]'>
            {page.ask.title}
          </p>
          {page.ask.text && (
            <p className={`mt-[10px] ${TEXT}`}>{page.ask.text}</p>
          )}
          <div className='mt-[16px]'>
            <LocalContacts />
          </div>
          <RequestButton label={page.hero.cta} />
        </div>
      </div>
    </ServiceBlock>

    <ServiceBlock title={page.relatedTitle} tinted={page.kind === 'industry'}>
      <LinkCards
        links={localPageLinks(page.related)}
        onTint={page.kind === 'industry'}
        namesOnly
      />
      <Link
        href={MANAGED_IT_HUB.href}
        className={`mt-[28px] inline-block ${TEXT_LINK}`}
      >
        Everything our managed IT services cover &rarr;
      </Link>
    </ServiceBlock>
  </>
);
