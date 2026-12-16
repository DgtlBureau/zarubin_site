import {
  managedItAudience,
  managedItDelivery,
  managedItFaq,
  managedItForm,
  managedItHero,
  managedItIntegrations,
  managedItMeta,
  managedItOnboarding,
  managedItPricing,
  managedItScope,
  managedItTestimonials,
} from '@/src/data/services/managedIt';
import { PRICE_ID } from '@/src/data/services/anchors';
import { localPageLinks } from '@/src/data/services/managedItLocal';
import Link from 'next/link';
import { ManagedItPrice } from './ManagedItPrice';
import {
  CardGrid,
  Faq,
  LABEL,
  LinkCards,
  LocalContacts,
  ServiceBlock,
  ServiceHero,
  Split,
  Steps,
  TEXT,
  TEXT_LINK,
  Testimonials,
} from './ServiceBlocks';
import { ServiceLeadForm } from './ServiceLeadForm';

export const ManagedItPage = () => (
  <>
    <ServiceHero content={managedItHero} />

    <ServiceBlock title='Who the service fits'>
      <CardGrid cards={managedItAudience} />
    </ServiceBlock>

    <ServiceBlock title={managedItIntegrations.title} tinted>
      <Split content={managedItIntegrations}>
        <div className='mt-[8px] flex flex-col gap-[10px]'>
          <Link href={managedItIntegrations.link.href} className={TEXT_LINK}>
            {managedItIntegrations.link.label} &rarr;
          </Link>
          <Link
            href={managedItIntegrations.caseLink.href}
            className={TEXT_LINK}
          >
            {managedItIntegrations.caseLink.label} &rarr;
          </Link>
        </div>
      </Split>
    </ServiceBlock>

    <ServiceBlock
      title='What we manage'
      intro='We take care of these areas of your IT. The price section lists what the monthly fee includes and what is billed separately.'
    >
      <CardGrid cards={managedItScope} columns={4} />
    </ServiceBlock>

    <ServiceBlock
      title='IT support by industry and by city'
      intro='These pages describe the work for one kind of company or one city in Orange County.'
      tinted
    >
      <h3 className={LABEL}>Industries</h3>
      <div className='mt-[16px]'>
        <LinkCards links={localPageLinks('industry')} onTint />
      </div>
      <h3 className={`mt-[36px] ${LABEL}`}>Cities</h3>
      <div className='mt-[16px]'>
        <LinkCards links={localPageLinks('city')} onTint />
      </div>
    </ServiceBlock>

    <ServiceBlock title='How onboarding works'>
      <Steps steps={managedItOnboarding} />
    </ServiceBlock>

    <ServiceBlock title={managedItPricing.title} id={PRICE_ID} tinted>
      <ManagedItPrice />
    </ServiceBlock>

    <ServiceBlock title={managedItDelivery.title}>
      <CardGrid
        columns={2}
        cards={[managedItDelivery.remote, managedItDelivery.onsite]}
      />
      <p className={`mt-[24px] ${TEXT}`}>{managedItDelivery.team}</p>
    </ServiceBlock>

    <ServiceBlock title={managedItTestimonials.title} tinted>
      <Testimonials
        ids={managedItTestimonials.ids}
        note={managedItTestimonials.note}
      />
    </ServiceBlock>

    <ServiceBlock title='Questions and answers'>
      <Faq items={managedItFaq} />
      <div className='mt-[28px]'>
        <LocalContacts />
      </div>
    </ServiceBlock>

    <ServiceLeadForm
      slug={managedItMeta.slug}
      serviceName={managedItMeta.serviceName}
      content={managedItForm}
    />
  </>
);
