'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import redirectsData from '@/src/data/redirects.json';

type RedirectRule = { source: string; destination: string };

const REDIRECTS = redirectsData as RedirectRule[];
const REDIRECT_MAP: Record<string, string> = REDIRECTS.reduce(
  (acc, r) => {
    acc[r.source] = r.destination;
    acc[`${r.source}/`] = r.destination;
    return acc;
  },
  {} as Record<string, string>,
);

const PAGES = [
  { href: '/', label: 'Home' },
  { href: '/managed-it', label: 'Managed IT services' },
  {
    href: '/custom-software-development',
    label: 'Custom software development',
  },
  { href: '/cases', label: 'Cases' },
];

export const NotFound = () => {
  // GitHub Pages serves 404.html for any unknown path. Static stubs from
  // scripts/generate-redirect-stubs.mjs handle most redirects server-side; this
  // hook catches edge cases (trailing-slash variants, propagation gaps).
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const current = window.location.pathname;
    const target =
      REDIRECT_MAP[current] ?? REDIRECT_MAP[current.replace(/\/$/, '')];
    if (target && target !== current) {
      window.location.replace(target);
    }
  }, []);

  return (
    <div className='mx-auto flex max-w-[760px] flex-col items-center px-[20px] py-[72px] text-center font-inter tablet:py-[112px]'>
      <p className='font-unbound text-[72px] font-bold leading-none tablet:text-[110px]'>
        404
      </p>
      <h1 className='mt-[24px] text-[28px] font-semibold leading-[1.2] tablet:text-[36px]'>
        Page not found
      </h1>
      <p className='mt-[12px] text-[17px] leading-[1.5] text-white/75 tablet:text-[19px]'>
        This page was moved or never existed. You can continue from one of these
        pages.
      </p>
      <nav aria-label='Main pages' className='mt-[32px] w-full'>
        <ul className='grid grid-cols-1 gap-[12px] text-left tablet:grid-cols-2'>
          {PAGES.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className='block rounded-[12px] border border-white/20 px-[20px] py-[16px] text-[17px] font-medium transition-colors hover:border-white'
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
