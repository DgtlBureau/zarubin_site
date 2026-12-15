import { COMPANY } from '@/src/data/company';
import { servicesMenu } from '@/src/utils/menuListLayer';
import Link from 'next/link';

/** Header dropdown under "Services": the two local service pages. */
export const ServicesSubMenu = ({ onClick }: { onClick: () => void }) => (
  <div className='w-[min(1200px,calc(100vw-40px))] py-[32px]'>
    <p className='font-inter text-[12px] font-semibold uppercase tracking-[0.1em] text-white/55'>
      Services in {COMPANY.city} and {COMPANY.county}
    </p>
    <ul className='mt-[16px] grid grid-cols-2 gap-[16px]'>
      {servicesMenu.map((item) => (
        <li key={item.link}>
          <Link
            href={item.link}
            onClick={onClick}
            className='group flex h-full flex-col rounded-[10px] border border-white/10 bg-white/5 p-[22px] transition-colors duration-200 hover:border-white/25 hover:bg-white/10'
          >
            <span className='font-inter text-[19px] font-semibold text-white'>
              {item.name}
            </span>
            <span className='mt-[8px] font-inter text-[15px] leading-[1.5] text-white/65'>
              {item.description}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </div>
);
