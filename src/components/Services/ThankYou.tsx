'use client';

import { MANAGED_IT_LOCAL_SLUGS } from '@/src/data/services/managedItLocalSlugs';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Container } from '../shared/Container/Container';
import { PhoneLink } from './PhoneLink';

// Shown after a service lead form is sent (/thank-you?service=<slug>).
// The steps repeat what the service pages promise, nothing more.

const NEXT_STEPS: Record<
  string,
  { back: string; steps: string[]; subPages?: readonly string[] }
> = {
  'managed-it': {
    back: '/managed-it',
    subPages: MANAGED_IT_LOCAL_SLUGS,
    steps: [
      'We read your request and call or write back to agree on a time.',
      'On a free 30-minute call you describe the company and its IT.',
      'After an audit of your setup you get a fixed monthly quote.',
    ],
  },
  'custom-software-development': {
    back: '/custom-software-development',
    steps: [
      'We read your request and call or write back to agree on a time.',
      'On a free 30-minute discovery call you describe the task and the systems you have.',
      'We tell you if we can solve it and what the technical scope stage will cover.',
    ],
  },
};

const DEFAULT_STEPS = {
  back: '/',
  steps: [
    'We read your request and call or write back to agree on a time.',
    'On a free 30-minute call you describe the task.',
  ],
};

export const ThankYou = () => {
  // Read on the client: the page is statically exported and has no server
  // access to the query string.
  const [service, setService] = useState('');
  const [sub, setSub] = useState('');
  const [fromHome, setFromHome] = useState(false);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    setService(query.get('service') ?? '');
    setSub(query.get('page') ?? '');
    setFromHome(query.get('from') === 'home');
  }, []);

  // Own keys only: ?service=constructor must not reach Object.prototype
  const entry: { back: string; steps: string[]; subPages?: readonly string[] } =
    Object.prototype.hasOwnProperty.call(NEXT_STEPS, service)
      ? NEXT_STEPS[service]
      : DEFAULT_STEPS;
  const { steps } = entry;
  // Back to the page the form was sent from: home, a city or industry page
  // the service really has, or the service page
  const servicePage = entry.subPages?.includes(sub)
    ? `${entry.back}/${sub}`
    : entry.back;
  const back = fromHome ? '/' : servicePage;

  return (
    <section className='bg-white py-[64px] text-text-dark tablet:py-[110px]'>
      <Container>
        <div className='mx-auto max-w-[720px]'>
          <h1 className='font-inter text-[34px] font-semibold leading-[1.1] tracking-[-0.02em] tablet:text-[48px]'>
            Thank you. We have received your request.
          </h1>
          <h2 className='mt-[36px] font-inter text-[13px] font-semibold uppercase tracking-[0.1em] text-text-dark/60'>
            What happens next
          </h2>
          <ol className='mt-[16px] flex flex-col gap-[14px]'>
            {steps.map((step, idx) => (
              <li
                key={step}
                className='flex gap-[14px] font-inter text-[17px] leading-[1.5] text-text-dark/80 tablet:text-[18px]'
              >
                <span className='font-semibold text-main-blue'>{idx + 1}.</span>
                {step}
              </li>
            ))}
          </ol>
          <p className='mt-[32px] font-inter text-[17px] leading-[1.5] text-text-dark/80 tablet:text-[18px]'>
            If the matter is urgent, call{' '}
            <PhoneLink
              place='thank-you'
              className='font-semibold text-text-dark underline-offset-4 hover:underline'
            />
            .
          </p>
          <Link
            href={back}
            className='mt-[36px] inline-block rounded-[8px] bg-main-blue px-[26px] py-[13px] font-inter text-[16px] font-semibold text-white transition-colors duration-200 hover:bg-main-blue-hover'
          >
            Back to the page
          </Link>
        </div>
      </Container>
    </section>
  );
};
