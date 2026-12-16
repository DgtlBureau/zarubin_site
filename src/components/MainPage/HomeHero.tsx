import heroPhoto from '@/public/assets/images/main/heroSlide/hero-conference-room.webp';
import { homeHero } from '@/src/data/home';
import { requestAnchor } from '@/src/data/services/anchors';
import Image from 'next/image';
import Link from 'next/link';
import { PhoneLink } from '../Services/PhoneLink';
import { Container } from '../shared/Container/Container';

// First screen of the home page: one headline and two equal service cards.
// The negative margin puts the photo under the header, which is transparent
// at the top of the home page (see Header.tsx).

export const HomeHero = () => (
  <section className='relative -mt-[100px] overflow-hidden bg-[#0c1f5a]'>
    <Image
      src={heroPhoto}
      alt=''
      fill
      priority
      fetchPriority='high'
      // The box is taller than the photo on phones, so the photo is drawn about
      // four screens wide; under the dark overlay half of that is enough.
      sizes='(min-width: 768px) 100vw, 200vw'
      className='object-cover object-center'
    />
    <div
      aria-hidden='true'
      className='absolute inset-0'
      style={{
        background:
          'linear-gradient(160deg, rgba(12,31,90,0.9) 0%, rgba(8,22,64,0.76) 55%, rgba(0,3,12,0.88) 100%)',
      }}
    />
    <Container className='relative pb-[48px] pt-[132px] tablet:pb-[72px] tablet:pt-[164px] desktop:pb-[88px] desktop:pt-[180px]'>
      <p className='w-fit rounded-full border border-white/20 bg-white/10 px-[16px] py-[7px] font-inter text-[13px] font-medium text-white/90 tablet:text-[15px]'>
        {homeHero.eyebrow}
      </p>
      <h1 className='mt-[20px] max-w-[1040px] font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] text-white mobile-big:text-[42px] tablet:text-[54px] desktop:text-[64px]'>
        {homeHero.h1}
      </h1>
      <p className='mt-[20px] max-w-[760px] font-inter text-[17px] leading-[1.55] text-white/80 tablet:text-[20px]'>
        {homeHero.lead}
      </p>

      <ul className='mt-[32px] grid grid-cols-1 gap-[16px] tablet:mt-[44px] tablet:grid-cols-2 tablet:gap-[24px]'>
        {homeHero.cards.map((card) => (
          <li
            key={card.service}
            className='flex flex-col rounded-[20px] bg-white p-[24px] text-text-dark tablet:p-[32px]'
          >
            <h2 className='font-inter text-[22px] font-semibold leading-[1.2] tracking-[-0.01em] tablet:text-[28px]'>
              {card.title}
            </h2>
            <p className='mt-[10px] font-inter text-[16px] leading-[1.55] text-text-dark/70 tablet:text-[17px]'>
              {card.text}
            </p>
            <p className='mb-[22px] mt-[16px] font-inter text-[17px] font-semibold text-text-dark tablet:text-[19px]'>
              {card.fact}
            </p>
            <div className='mt-auto flex flex-wrap items-center gap-x-[24px] gap-y-[14px]'>
              <a
                href={`#${requestAnchor(card.service)}`}
                className='rounded-[8px] bg-main-blue px-[26px] py-[13px] font-inter text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-main-blue-hover'
              >
                {card.cta}
              </a>
              <Link
                href={card.link.href}
                aria-label={`${card.title}: ${card.link.label.toLowerCase()}`}
                className='font-inter text-[16px] font-semibold text-main-blue underline-offset-4 hover:underline'
              >
                {card.link.label} &rarr;
              </Link>
            </div>
          </li>
        ))}
      </ul>

      <p className='mt-[24px] font-inter text-[16px] text-white/75 tablet:text-[17px]'>
        Or call{' '}
        <PhoneLink
          place='hero'
          className='font-semibold text-white underline-offset-4 hover:underline'
        />
      </p>
    </Container>
  </section>
);
