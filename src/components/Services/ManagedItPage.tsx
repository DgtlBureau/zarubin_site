import {
  managedItAudience,
  managedItDelivery,
  managedItFaq,
  managedItForm,
  managedItHealthcare,
  managedItHero,
  managedItIntegrations,
  managedItMeta,
  managedItOnboarding,
  managedItPricing,
  managedItScope,
  managedItSla,
  managedItTestimonials,
} from '@/src/data/services/managedIt';
import Link from 'next/link';
import {
  BulletList,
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
const LABEL =
  'font-inter text-[13px] font-semibold uppercase tracking-[0.1em] text-text-dark/60';
const LINK =
  'font-inter text-[16px] font-semibold text-main-blue underline-offset-4 hover:underline';

// Support hours and response time appear only once the owner gives both
const showSla = Boolean(managedItSla.hours && managedItSla.response);

export const ManagedItPage = () => (
  <>
    <ServiceHero content={managedItHero} />

    <ServiceBlock title='Who the service fits'>
      <CardGrid cards={managedItAudience} />
    </ServiceBlock>

    <ServiceBlock title={managedItIntegrations.title} tinted>
      <div className='grid grid-cols-1 gap-[28px] laptop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] laptop:gap-[56px]'>
        <div className='flex flex-col gap-[16px]'>
          {managedItIntegrations.text.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
          <div className='mt-[8px] flex flex-col gap-[10px]'>
            <Link href={managedItIntegrations.link.href} className={LINK}>
              {managedItIntegrations.link.label} &rarr;
            </Link>
            <Link href={managedItIntegrations.caseLink.href} className={LINK}>
              {managedItIntegrations.caseLink.label} &rarr;
            </Link>
          </div>
        </div>
        <div className='rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[28px]'>
          <h3 className={LABEL}>What we connect</h3>
          <ul className='mt-[16px] flex flex-col gap-[12px]'>
            {managedItIntegrations.examples.map((example) => (
              <li
                key={example}
                className='flex items-start gap-[12px] font-inter text-[16px] leading-[1.45] text-text-dark tablet:text-[17px]'
              >
                <span
                  aria-hidden='true'
                  className='mt-[9px] h-[6px] w-[6px] shrink-0 rounded-full bg-main-blue'
                />
                {example}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ServiceBlock>

    <ServiceBlock
      title='What we manage'
      intro='One contract covers the systems an office depends on every day.'
    >
      <CardGrid cards={managedItScope} columns={4} />
    </ServiceBlock>

    <ServiceBlock title={managedItHealthcare.title} tinted>
      <div className='grid grid-cols-1 gap-[28px] laptop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] laptop:gap-[56px]'>
        <div className='flex flex-col gap-[16px]'>
          {managedItHealthcare.text.map((paragraph) => (
            <p key={paragraph} className={TEXT}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className='rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[28px]'>
          <h3 className={LABEL}>{managedItHealthcare.listTitle}</h3>
          <BulletList items={managedItHealthcare.items} className='mt-[16px]' />
        </div>
      </div>
    </ServiceBlock>

    <ServiceBlock title='How onboarding works'>
      <Steps steps={managedItOnboarding} />
    </ServiceBlock>

    <ServiceBlock title={managedItPricing.title} tinted>
      <div className='grid grid-cols-1 gap-[16px] tablet:gap-[20px] laptop:grid-cols-3'>
        <div className='rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[32px]'>
          <h3 className={LABEL}>From</h3>
          <p className='mt-[14px] font-inter text-text-dark'>
            <span className='text-[48px] font-semibold leading-[1] tracking-[-0.02em] tablet:text-[60px]'>
              {managedItPricing.price}
            </span>{' '}
            <span className='text-[16px] text-text-dark/65 tablet:text-[17px]'>
              {managedItPricing.unit}
            </span>
          </p>
          <p className={`mt-[16px] ${TEXT}`}>{managedItPricing.text}</p>
          {showSla && (
            <dl className='mt-[18px] flex flex-col gap-[6px] font-inter text-[16px] text-text-dark'>
              <div className='flex gap-[8px]'>
                <dt className='text-text-dark/60'>Support hours:</dt>
                <dd className='font-semibold'>{managedItSla.hours}</dd>
              </div>
              <div className='flex gap-[8px]'>
                <dt className='text-text-dark/60'>Response time:</dt>
                <dd className='font-semibold'>{managedItSla.response}</dd>
              </div>
            </dl>
          )}
        </div>
        <div className='rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[32px]'>
          <h3 className={LABEL}>{managedItPricing.includedTitle}</h3>
          <BulletList items={managedItPricing.included} className='mt-[16px]' />
        </div>
        <div className='rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[32px]'>
          <h3 className={LABEL}>{managedItPricing.separateTitle}</h3>
          <BulletList items={managedItPricing.separate} className='mt-[16px]' />
        </div>
      </div>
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
