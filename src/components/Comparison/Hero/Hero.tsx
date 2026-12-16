import Link from 'next/link';
import { Breadcrumb, Breadcrumbs } from '../../shared/Breadcrumbs/Breadcrumbs';

const BREADCRUMBS: Breadcrumb[] = [
  { title: 'Main', link: '/' },
  { title: 'Comparison' },
];

export const Hero = () => {
  return (
    <div className='flex flex-col gap-[20px] break-words pb-[60px]'>
      <Breadcrumbs breadcrumbs={BREADCRUMBS} />
      <h1 className='page-headings z-[5] font-unbound font-bold uppercase leading-[1.14] desktop:font-black'>
        <span className='text-stroke desktop:leading-[1.22] desktop-hard:text-[100px]'>
          Custom software:
        </span>{' '}
        <br />
        in-house, agency or consultancy
      </h1>
      <p className='z-[5] max-w-[900px] font-inter text-[16px] font-normal leading-[1.2] tablet:text-[20px] desktop:text-[20px] desktop-hard:text-[20px]'>
        The BrightByte is an IT and software company based in Irvine, CA, and
        has built custom software since 2018. The table compares hiring us with
        building the product with your own team or with a large consultancy.{' '}
        <Link
          href='/custom-software-development'
          className='underline underline-offset-4'
        >
          How our custom software development works
        </Link>
        .
      </p>
    </div>
  );
};
