import { COMPANY } from '@/src/data/company';
import {
  HeroPhoto,
  LocalFact,
  PageLink,
  ServiceCard,
  ServiceFaq,
  ServiceHeroContent,
  ServiceStep,
  SplitContent,
} from '@/src/data/services/types';
import { REQUEST_ID } from '@/src/data/services/anchors';
import { cn } from '@/src/lib/utils';
import { FeedbackDataMain } from '@/src/utils/DataLayers/FeedbackData';
import Image from 'next/image';
import Link from 'next/link';
import { PropsWithChildren } from 'react';
import { Container } from '../shared/Container/Container';
import { PhoneLink } from './PhoneLink';

// Building blocks shared by the service pages (/managed-it with its city
// and industry pages, and /custom-software-development). All of them are
// server components; the only client parts are the phone link and the lead
// form.

// Text styles shared by the service pages
export const TEXT =
  'font-inter text-[16px] leading-[1.6] text-text-dark/70 tablet:text-[17px]';
export const LABEL =
  'font-inter text-[13px] font-semibold uppercase tracking-[0.1em] text-text-dark/60';
export const TEXT_LINK =
  'font-inter text-[16px] font-semibold text-main-blue underline-offset-4 hover:underline';
/** White button on the dark blue gradient: hero and call-to-action band. */
export const BUTTON_ON_DARK =
  'w-fit rounded-[8px] bg-white px-[28px] py-[14px] font-inter text-[16px] font-semibold text-gray-900 transition-colors duration-200 hover:bg-white/90 tablet:text-[17px]';
const PILL =
  'w-fit rounded-full border border-white/20 bg-white/10 px-[16px] py-[7px] font-inter text-[13px] font-medium text-white/90 tablet:text-[15px]';

/**
 * City photo of the first screen: a strip above the text on small screens, the
 * right half on wide ones, fading into the dark blue on the side of the text.
 */
const HeroPicture = ({ photo }: { photo: HeroPhoto }) => (
  <figure className='relative order-first h-[150px] tablet:h-[220px] laptop:absolute laptop:inset-y-0 laptop:right-0 laptop:h-auto laptop:w-[52%]'>
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      priority
      fetchPriority='high'
      style={{ objectPosition: photo.position }}
      sizes='(min-width: 1200px) 52vw, 100vw'
      className='object-cover [mask-image:linear-gradient(to_bottom,#000_60%,transparent)] laptop:[mask-image:linear-gradient(to_right,transparent,#000_45%)]'
    />
    <figcaption className='absolute bottom-[6px] right-[10px] rounded-[6px] bg-main-bg/70 px-[8px] py-[3px] font-inter text-[11px] leading-[1.4] text-white/85 laptop:bottom-[16px] laptop:right-[20px] laptop:text-[12px]'>
      {photo.place}. Photo:{' '}
      <a
        href={photo.sourceUrl}
        target='_blank'
        rel='noopener noreferrer'
        className='underline underline-offset-2'
      >
        {photo.author}
      </a>
      ,{' '}
      <a
        href={photo.licenseUrl}
        target='_blank'
        rel='license noopener noreferrer'
        className='underline underline-offset-2'
      >
        {photo.license}
      </a>
      , cropped
    </figcaption>
  </figure>
);

interface HeroProps {
  content: ServiceHeroContent;
  /** Parent page of a city or industry page; the eyebrow is the last crumb. */
  parent?: { href: string; label: string };
}

export const ServiceHero = ({ content, parent }: HeroProps) => (
  <section
    className='relative flex flex-col overflow-hidden'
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
    {/* The text layer covers the photo, so only its own elements take clicks */}
    <Container
      className={cn(
        'relative w-full py-[56px] tablet:py-[88px] desktop:py-[112px]',
        content.photo &&
          'z-[1] pt-[16px] tablet:pt-[24px] laptop:pointer-events-none laptop:pt-[88px] laptop:[&>*]:pointer-events-auto laptop:[&>*]:max-w-[620px]',
      )}
    >
      {parent ? (
        <nav aria-label='Breadcrumb' className={PILL}>
          <ol className='flex flex-wrap items-center gap-x-[8px]'>
            <li>
              <Link
                href={parent.href}
                className='text-white underline underline-offset-4'
              >
                {parent.label}
              </Link>
            </li>
            <li aria-hidden='true' className='text-white/50'>
              /
            </li>
            <li aria-current='page'>{content.eyebrow}</li>
          </ol>
        </nav>
      ) : (
        <p className={PILL}>{content.eyebrow}</p>
      )}
      <h1 className='mt-[20px] max-w-[980px] font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white mobile-big:text-[42px] tablet:text-[54px] desktop:text-[64px]'>
        {content.h1}
      </h1>
      <p className='mt-[20px] max-w-[760px] font-inter text-[17px] leading-[1.55] text-white/75 tablet:text-[20px]'>
        {content.lead}
      </p>

      <div className='mt-[32px] flex flex-col gap-[18px] mobile-big:flex-row mobile-big:items-center mobile-big:gap-[28px]'>
        <a href={`#${REQUEST_ID}`} className={BUTTON_ON_DARK}>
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

      {content.ctaNote && (
        <p className='mt-[14px] max-w-[620px] font-inter text-[14px] leading-[1.5] text-white/70 tablet:text-[15px]'>
          {content.ctaNote}
        </p>
      )}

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
      {content.secondary && (
        <a
          href={content.secondary.href}
          className='mt-[18px] inline-block font-inter text-[15px] font-medium text-white/80 underline underline-offset-4 hover:text-white tablet:text-[16px]'
        >
          {content.secondary.label}
        </a>
      )}
    </Container>
    {/* After the text for keyboard users; on small screens shown above it */}
    {content.photo && <HeroPicture photo={content.photo} />}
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
        {card.link && (
          <Link
            href={card.link.href}
            className={cn(TEXT_LINK, 'mt-[16px] inline-block text-[15px]')}
          >
            {card.link.label} &rarr;
          </Link>
        )}
      </li>
    ))}
  </ul>
);

/** Paragraphs on the left, a titled list in a card on the right. */
export const Split = ({
  content,
  children,
}: PropsWithChildren<{ content: Omit<SplitContent, 'title'> }>) => (
  <div className='grid grid-cols-1 gap-[28px] laptop:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] laptop:gap-[56px]'>
    <div className='flex flex-col gap-[16px]'>
      {content.text.map((paragraph) => (
        <p key={paragraph} className={TEXT}>
          {paragraph}
        </p>
      ))}
      {children}
    </div>
    <div className='h-fit rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[28px]'>
      <h3 className={LABEL}>{content.listTitle}</h3>
      <BulletList items={content.items} className='mt-[16px]' />
    </div>
  </div>
);

/** Short facts as label and value pairs, each line answers one question. */
export const KeyFacts = ({ facts }: { facts: LocalFact[] }) => (
  <dl className='grid grid-cols-1 gap-x-[40px] tablet:grid-cols-2'>
    {facts.map((fact) => (
      <div
        key={fact.label}
        className='flex flex-col gap-[4px] border-t border-text-dark/10 py-[16px] mobile-big:flex-row mobile-big:gap-[20px]'
      >
        <dt className='shrink-0 font-inter text-[15px] text-text-dark/60 mobile-big:w-[150px]'>
          {fact.label}
        </dt>
        <dd className='font-inter text-[16px] font-medium leading-[1.45] text-text-dark'>
          {fact.value}
        </dd>
      </div>
    ))}
  </dl>
);

/** Cards that lead to other pages of the same service. */
export const LinkCards = ({
  links,
  onTint,
  namesOnly,
}: {
  links: PageLink[];
  onTint?: boolean;
  /** City pages link to each other by name, without the same teasers. */
  namesOnly?: boolean;
}) => (
  <ul
    className={cn(
      'grid grid-cols-1 gap-[16px] tablet:grid-cols-2 tablet:gap-[20px]',
      links.length === 5 && 'desktop:grid-cols-5',
      links.length === 6 && 'desktop:grid-cols-3',
      links.length !== 5 && links.length !== 6 && 'desktop:grid-cols-4',
    )}
  >
    {links.map((link) => (
      <li key={link.href}>
        <Link
          href={link.href}
          className={cn(
            'group flex h-full flex-col rounded-[16px] border border-text-dark/10 p-[24px] transition-colors duration-200 hover:border-main-blue',
            onTint ? 'bg-white' : 'bg-card-bg',
          )}
        >
          <span className='font-inter text-[18px] font-semibold leading-[1.3] text-text-dark group-hover:text-main-blue'>
            {link.name} <span aria-hidden='true'>&rarr;</span>
          </span>
          {!namesOnly && (
            <span className='mt-[8px] font-inter text-[15px] leading-[1.5] text-text-dark/65'>
              {link.teaser}
            </span>
          )}
        </Link>
      </li>
    ))}
  </ul>
);

/** Blue button under a content block that leads to the lead form. */
export const RequestButton = ({ label }: { label: string }) => (
  <a
    href={`#${REQUEST_ID}`}
    className='mt-[28px] inline-block rounded-[8px] bg-main-blue px-[26px] py-[13px] font-inter text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-main-blue-hover'
  >
    {label}
  </a>
);

/** Call to action between content blocks: button to the form and the phone. */
export const CtaBand = ({
  title,
  text,
  button,
}: {
  title: string;
  text: string;
  button: string;
}) => (
  <section className='bg-white pb-[48px] tablet:pb-[72px]'>
    <Container>
      <div
        className='flex flex-col gap-[24px] rounded-[20px] px-[24px] py-[32px] tablet:px-[40px] tablet:py-[40px] laptop:flex-row laptop:items-center laptop:justify-between laptop:gap-[48px]'
        style={{
          background:
            'linear-gradient(160deg,#12296b 0%,#0c1f5a 55%,#081640 100%)',
        }}
      >
        <div className='max-w-[720px]'>
          <h2 className='font-inter text-[22px] font-semibold leading-[1.25] text-white tablet:text-[28px]'>
            {title}
          </h2>
          <p className='mt-[10px] font-inter text-[16px] leading-[1.55] text-white/75 tablet:text-[17px]'>
            {text}
          </p>
        </div>
        <div className='flex shrink-0 flex-col gap-[12px] mobile-big:flex-row mobile-big:items-center mobile-big:gap-[24px] laptop:flex-col laptop:items-start laptop:gap-[12px]'>
          <a href={`#${REQUEST_ID}`} className={BUTTON_ON_DARK}>
            {button}
          </a>
          <span className='font-inter text-[15px] text-white/70 tablet:text-[16px]'>
            or call{' '}
            <PhoneLink
              place='cta'
              className='font-semibold text-white underline-offset-4 hover:underline'
            />
          </span>
        </div>
      </div>
    </Container>
  </section>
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
