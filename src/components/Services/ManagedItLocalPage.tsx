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
import { ManagedItPrice } from './ManagedItPrice';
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

// One template for the city and industry pages under /managed-it. The two
// kinds share the hero, the facts, the price, the questions and the form;
// the blocks between them differ. Content: src/data/services/managedItLocal.ts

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

    <CtaBand {...page.cta} />

    <ServiceBlock title='Price' id={PRICE_ID} tinted>
      <ManagedItPrice compact />
      <RequestButton label={page.cta.button} />
    </ServiceBlock>

    <ServiceBlock title={`Questions about IT support in ${page.name}`}>
      <Faq items={page.faq} />
      <AskUs />
      <div className='mt-[12px]'>
        <LocalContacts />
      </div>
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

    <ServiceBlock title={page.glanceTitle}>
      <KeyFacts facts={page.glance} />
    </ServiceBlock>

    {page.kind === 'city' ? (
      <CityBlocks page={page} />
    ) : (
      <IndustryBlocks page={page} />
    )}

    <ServiceBlock title={page.relatedTitle} tinted={page.kind === 'city'}>
      <LinkCards
        links={localPageLinks(page.related)}
        onTint={page.kind === 'city'}
      />
      <Link
        href={MANAGED_IT_HUB.href}
        className={`mt-[28px] inline-block ${TEXT_LINK}`}
      >
        Everything our managed IT services cover &rarr;
      </Link>
    </ServiceBlock>

    <ServiceLeadForm
      slug={managedItMeta.slug}
      serviceName={`${managedItMeta.serviceName}, ${page.name}`}
      subPage={page.slug}
      content={page.form}
    />
  </>
);
