import { MANAGED_IT_PRICE_FROM } from '@/src/data/services/managedIt';
import { cn } from '@/src/lib/utils';
import { useId } from 'react';

// Starting monthly price for a chosen team size. Every figure in the crowd is
// one person, so the row shows what the price is counted by. The range is the
// company size the service is written for.

const MIN = 10;
const MAX = 99;
const PEOPLE = Array.from({ length: MAX }, (_, idx) => idx);

export const startingTotal = (people: number) =>
  `$${(people * MANAGED_IT_PRICE_FROM).toLocaleString('en-US')}`;

const VALUE =
  'mt-[4px] block text-[40px] font-semibold leading-[1] tabular-nums tracking-[-0.02em] text-white tablet:text-[48px]';

interface Props {
  people: number;
  onChange: (people: number) => void;
}

export const TeamPriceCalculator = ({ people, onChange }: Props) => {
  const id = useId();
  const total = startingTotal(people);
  const filled = ((people - MIN) / (MAX - MIN)) * 100;

  return (
    <div className='font-inter text-[15px] leading-[1.4] text-white/75 tablet:text-[16px]'>
      <div className='flex items-end justify-between gap-[20px]'>
        <label htmlFor={id}>
          People
          <span className={VALUE}>{people}</span>
        </label>
        {/* The slider announces the sum itself through aria-valuetext */}
        <output htmlFor={id} aria-live='off' className='text-right'>
          Starting price per month
          <span className={VALUE}>{total}</span>
        </output>
      </div>

      <svg aria-hidden='true' className='hidden'>
        <symbol id={`${id}-person`} viewBox='0 0 20 32'>
          <circle cx='10' cy='6' r='5' />
          <path d='M1 32V21a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8v11z' />
        </symbol>
      </svg>
      <div
        aria-hidden='true'
        className='mt-[24px] grid grid-cols-[repeat(25,minmax(0,1fr))] gap-x-[4px] gap-y-[7px]'
      >
        {PEOPLE.map((idx) => (
          <svg
            key={idx}
            className={cn(
              'mx-auto w-full max-w-[13px] transition-colors duration-150 motion-reduce:transition-none',
              idx < people ? 'fill-main-orange' : 'fill-white/15',
            )}
            viewBox='0 0 20 32'
          >
            <use href={`#${id}-person`} />
          </svg>
        ))}
      </div>

      <input
        id={id}
        type='range'
        min={MIN}
        max={MAX}
        value={people}
        onChange={(event) => onChange(Number(event.target.value))}
        aria-valuetext={`${people} people, from ${total} per month`}
        className='mt-[14px] h-[26px] w-full cursor-pointer appearance-none rounded-full bg-transparent bg-[length:100%_6px] bg-center bg-no-repeat outline-offset-[12px] outline-white focus-visible:outline focus-visible:outline-2 [&::-moz-range-thumb]:h-[26px] [&::-moz-range-thumb]:w-[26px] [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-white [&::-webkit-slider-thumb]:h-[26px] [&::-webkit-slider-thumb]:w-[26px] [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white'
        style={{
          backgroundImage: `linear-gradient(to right, #F8AE3C ${filled}%, rgba(255,255,255,0.2) ${filled}%)`,
        }}
      />
      <div
        aria-hidden='true'
        className='mt-[6px] flex justify-between text-[14px] text-white/60'
      >
        <span>{MIN}</span>
        <span>{MAX}</span>
      </div>
    </div>
  );
};
