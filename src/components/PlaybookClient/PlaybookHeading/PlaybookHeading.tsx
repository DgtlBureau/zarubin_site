'use client';

import { MenuItems } from '@/src/utils/enums';
import { preloadUnbounded } from '@/src/utils/fontPreload';
import { underscopeReverter } from '@/src/utils/formatter/underscopeFormatter';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const FILTER_CLASS =
  'text-[18px] leading-[1.3] text-main-blue tablet:text-[20px] tablet:leading-[1.2]';

// Query-string filters exist only in the browser; reading them suspends
// rendering, so they sit in their own boundary and the H1 stays in the HTML.
const PlaybookHeadingFilters = () => {
  const searchParams = useSearchParams();
  const subCategory = searchParams.get('sub-category');
  const tag = searchParams.get('tag');

  return (
    <>
      <span className={FILTER_CLASS}>
        {subCategory && `/ ${underscopeReverter(subCategory)}`}
      </span>{' '}
      <span className={FILTER_CLASS}>
        {tag && `/ ${underscopeReverter(tag)}`}
      </span>
    </>
  );
};

export const PlaybookHeading = () => {
  const pathname = usePathname();
  // The card titles below are Unbounded Bold. When the face arrives after
  // first paint, titles near a line break rewrap and push the list down (CLS)
  preloadUnbounded(700);

  const pathnameArr = pathname.split('/').filter((item) => item !== '');
  const pathTitle =
    pathnameArr.length < 2
      ? `${MenuItems.PLAYBOOK.toLowerCase()}`
      : pathnameArr[1];

  return (
    <div>
      <h1 className='page-headings w-full text-center font-unbound uppercase leading-[1.16] tablet:leading-[1] laptop-big:text-start'>
        {pathTitle}{' '}
        <Suspense>
          <PlaybookHeadingFilters />
        </Suspense>
      </h1>
    </div>
  );
};
