import { SystemLink } from '@/src/data/services/types';
import { cn } from '@/src/lib/utils';

// Which systems our developers connect. Every row on the left leads to the
// system on the right by the same dotted line as in the service diagram.

const CHIP =
  'flex min-h-[64px] items-center rounded-[12px] bg-white px-[14px] py-[10px] font-inter text-[15px] leading-[1.35] tablet:min-h-[72px] tablet:px-[20px] tablet:text-[16px]';

const Line = () => (
  <svg
    aria-hidden='true'
    viewBox='0 0 100 10'
    preserveAspectRatio='none'
    className='h-[10px] w-[28px] shrink-0 tablet:w-[72px]'
  >
    <path
      d='M0 5H100'
      fill='none'
      stroke='#013EDF'
      strokeWidth='2'
      strokeDasharray='2 7'
      strokeLinecap='round'
      vectorEffect='non-scaling-stroke'
    />
  </svg>
);

export const SystemLinks = ({
  title,
  links,
}: {
  title: string;
  links: SystemLink[];
}) => (
  <div className='rounded-[20px] bg-[#EAF0FF] p-[20px] tablet:p-[32px]'>
    <h3 className='font-inter text-[18px] font-semibold text-text-dark'>
      {title}
    </h3>
    <ul className='mt-[18px] flex flex-col gap-[12px]'>
      {links.map(({ from, to }) => (
        <li
          key={to}
          className='grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-stretch'
        >
          <ul className='flex flex-col gap-[12px]'>
            {from.map((item) => (
              <li key={item} className='flex items-center'>
                <span className={cn(CHIP, 'grow font-medium text-text-dark')}>
                  {item}
                </span>
                <Line />
              </li>
            ))}
          </ul>
          <span className='sr-only'>connected with</span>
          <span className={cn(CHIP, 'font-semibold text-main-blue')}>{to}</span>
        </li>
      ))}
    </ul>
  </div>
);
