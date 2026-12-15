import { COMPANY } from '@/src/data/company';
import {
  ServiceCard,
  ServiceFaq,
  ServiceHeroContent,
  ServiceStep,
} from '@/src/data/services/types';
import { cn } from '@/src/lib/utils';
import { FeedbackDataMain } from '@/src/utils/DataLayers/FeedbackData';
import Image from 'next/image';
import { PropsWithChildren } from 'react';
import { Container } from '../shared/Container/Container';
import { PhoneLink } from './PhoneLink';

// Building blocks shared by the two service pages (/managed-it and
// /custom-software-development). All of them are server components; the
// only client parts are the phone link and the lead form.

export const ServiceHero = ({ content }: { content: ServiceHeroContent }) => (
  <section
    className='relative overflow-hidden'
    style={{
      background: 'linear-gradient(160deg,#12296b 0%,#0c1f5a 45%,#00030c 100%)',
    }}
  >
    <div
      aria-hidden='true'
      className='pointer-events-none absolute inset-0'
      style={{
        background:
          'radial-gradient(50% 70% at 85% 20%, rgba(90,130,230,0.28), transparent 70%)',
      }}
    />
    <Container className='relative py-[56px] tablet:py-[88px] desktop:py-[112px]'>
      <p className='w-fit rounded-full border border-white/20 bg-white/10 px-[16px] py-[7px] font-inter text-[13px] font-medium text-white/90 tablet:text-[15px]'>
        {content.eyebrow}
      </p>
      <h1 className='mt-[20px] max-w-[980px] font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white mobile-big:text-[42px] tablet:text-[54px] desktop:text-[64px]'>
        {content.h1}
      </h1>
      <p className='mt-[20px] max-w-[760px] font-inter text-[17px] leading-[1.55] text-white/75 tablet:text-[20px]'>
        {content.lead}
      </p>

      <div className='mt-[32px] flex flex-col gap-[18px] mobile-big:flex-row mobile-big:items-center mobile-big:gap-[28px]'>
        <a
          href='#request'
          className='w-fit rounded-[8px] bg-white px-[28px] py-[14px] font-inter text-[16px] font-semibold text-gray-900 transition-colors duration-200 hover:bg-white/90 tablet:text-[17px]'
        >
          {content.cta}
        </a>
        <span className='font-inter text-[16px] text-white/70 tablet:text-[17px]'>
          or call{' '}
          <PhoneLink
            place='hero'
            className='font-semibold text-white underline-offset-4 hover:underline'
          />
        </span>
      </div>

      <ul className='mt-[40px] flex flex-wrap gap-[10px] tablet:mt-[56px]'>
        {content.facts.map((fact) => (
          <li
            key={fact}
            className='rounded-full border border-white/15 px-[16px] py-[8px] font-inter text-[14px] text-white/80 tablet:text-[15px]'
          >
            {fact}
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

interface BlockProps {
  title: string;
  intro?: string;
  /** Light gray background to separate neighbouring white blocks. */
  tinted?: boolean;
  id?: string;
}

/** White page section with an H2 and optional intro paragraph. */
export const ServiceBlock = ({
  title,
  intro,
  tinted,
  id,
  children,
}: PropsWithChildren<BlockProps>) => (
  <section
    id={id}
    className={cn(
      'scroll-mt-[100px] py-[48px] text-text-dark tablet:py-[72px]',
      tinted ? 'bg-card-bg' : 'bg-white',
    )}
  >
    <Container>
      <h2 className='max-w-[820px] font-inter text-[26px] font-semibold leading-[1.2] tracking-[-0.01em] text-text-dark tablet:text-[36px]'>
        {title}
      </h2>
      {intro && (
        <p className='mt-[12px] max-w-[760px] font-inter text-[16px] leading-[1.55] text-text-dark/65 tablet:text-[18px]'>
          {intro}
        </p>
      )}
      <div className='mt-[28px] tablet:mt-[40px]'>{children}</div>
    </Container>
  </section>
);

/** Plain list with blue dots, used in cards and in two-column blocks. */
export const BulletList = ({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) => (
  <ul className={cn('flex flex-col gap-[8px]', className)}>
    {items.map((item) => (
      <li
        key={item}
        className='flex items-start gap-[10px] font-inter text-[15px] leading-[1.45] text-text-dark/80'
      >
        <span
          aria-hidden='true'
          className='mt-[8px] h-[5px] w-[5px] shrink-0 rounded-full bg-main-blue'
        />
        {item}
      </li>
    ))}
  </ul>
);

export const CardGrid = ({
  cards,
  onTint,
  columns = 3,
}: {
  cards: ServiceCard[];
  /** Cards on a tinted block are white, on a white block light gray. */
  onTint?: boolean;
  columns?: 2 | 3 | 4;
}) => (
  <ul
    className={cn(
      'grid grid-cols-1 gap-[16px] tablet:grid-cols-2 tablet:gap-[20px]',
      columns === 3 && 'desktop:grid-cols-3',
      columns === 4 && 'laptop:grid-cols-3 desktop:grid-cols-4',
    )}
  >
    {cards.map((card) => (
      <li
        key={card.title}
        className={cn(
          'rounded-[16px] border border-text-dark/10 p-[24px] tablet:p-[28px]',
          onTint ? 'bg-white' : 'bg-card-bg',
        )}
      >
        <h3 className='font-inter text-[18px] font-semibold leading-[1.3] text-text-dark'>
          {card.title}
        </h3>
        <p className='mt-[10px] font-inter text-[15px] leading-[1.55] text-text-dark/65 tablet:text-[16px]'>
          {card.text}
        </p>
        {card.items && <BulletList items={card.items} className='mt-[14px]' />}
      </li>
    ))}
  </ul>
);

export const Steps = ({ steps }: { steps: ServiceStep[] }) => (
  <ol className='grid grid-cols-1 gap-[28px] tablet:grid-cols-2 desktop:grid-cols-4 desktop:gap-[32px]'>
    {steps.map((step, idx) => (
      <li key={step.title} className='flex flex-col'>
        <span
          aria-hidden='true'
          className='font-inter text-[36px] font-bold leading-[1] tracking-[-0.04em] text-main-blue/25 tablet:text-[44px]'
        >
          {String(idx + 1).padStart(2, '0')}
        </span>
        <h3 className='mt-[12px] font-inter text-[18px] font-semibold leading-[1.3] text-text-dark'>
          {step.title}
        </h3>
        <p className='mt-[8px] font-inter text-[15px] leading-[1.55] text-text-dark/65 tablet:text-[16px]'>
          {step.text}
        </p>
        {step.detail && (
          <span className='mt-[12px] w-fit rounded-full bg-text-dark/5 px-[12px] py-[5px] font-inter text-[13px] font-medium text-text-dark/60'>
            {step.detail}
          </span>
        )}
      </li>
    ))}
  </ol>
);

export const Faq = ({ items }: { items: ServiceFaq[] }) => (
  <div className='max-w-[900px] divide-y divide-text-dark/10 border-y border-text-dark/10'>
    {items.map((item) => (
      <details key={item.question} className='group py-[18px] tablet:py-[22px]'>
        <summary className='flex cursor-pointer list-none items-start justify-between gap-[20px] font-inter text-[17px] font-semibold leading-[1.35] text-text-dark tablet:text-[19px] [&::-webkit-details-marker]:hidden'>
          {item.question}
          <span
            aria-hidden='true'
            className='mt-[2px] text-[22px] font-normal leading-none text-text-dark/40 transition-transform duration-200 group-open:rotate-45'
          >
            +
          </span>
        </summary>
        <p className='mt-[10px] max-w-[760px] font-inter text-[15px] leading-[1.6] text-text-dark/70 tablet:text-[16px]'>
          {item.answer}
        </p>
      </details>
    ))}
  </div>
);

export const Testimonials = ({
  ids,
  note,
}: {
  ids: number[];
  note?: string;
}) => {
  const reviews = ids
    .map((id) => FeedbackDataMain.find((item) => item.id === id))
    .filter((item) => item !== undefined);

  return (
    <>
      {note && (
        <p className='-mt-[12px] mb-[28px] max-w-[760px] font-inter text-[15px] leading-[1.55] text-text-dark/60 tablet:-mt-[20px] tablet:text-[16px]'>
          {note}
        </p>
      )}
      <ul
        className={cn(
          'grid grid-cols-1 gap-[16px] tablet:gap-[20px]',
          reviews.length === 2 ? 'laptop:grid-cols-2' : 'laptop:grid-cols-3',
        )}
      >
        {reviews.map((review) => (
          <li
            key={review.id}
            className='flex flex-col rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[28px]'
          >
            <blockquote className='font-inter text-[15px] leading-[1.6] text-text-dark/80 tablet:text-[16px]'>
              {review.feedback}
            </blockquote>
            <div className='mt-auto flex items-center gap-[14px] pt-[24px]'>
              <Image
                src={review.image}
                alt={review.name}
                sizes='56px'
                className='h-[56px] w-[56px] rounded-full object-cover'
              />
              <div>
                <p className='font-inter text-[16px] font-semibold text-text-dark'>
                  {review.name}
                </p>
                <p className='font-inter text-[14px] text-text-dark/60'>
                  {review.job}
                </p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

/** Company name, city and phone in one line under the page content. */
export const LocalContacts = () => (
  <p className='font-inter text-[15px] leading-[1.55] text-text-dark/65 tablet:text-[16px]'>
    {COMPANY.name}, {COMPANY.addressLine}.{' '}
    <PhoneLink
      place='content'
      className='font-semibold text-text-dark underline-offset-4 hover:underline'
    />
  </p>
);
