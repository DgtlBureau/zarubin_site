import { managedItPricing, managedItSla } from '@/src/data/services/managedIt';
import { BulletList, LABEL, TEXT } from './ServiceBlocks';

// Price of managed IT on the hub. City and industry pages show a calculator
// and a short list instead: LocalQuote and PriceCovers.

const CARD =
  'rounded-[16px] border border-text-dark/10 bg-white p-[24px] tablet:p-[32px]';

export const ManagedItPrice = () => (
  <div className='grid grid-cols-1 gap-[16px] tablet:gap-[20px] laptop:grid-cols-3'>
    <div className={CARD}>
      <h3 className={LABEL}>From</h3>
      <p className='mt-[14px] font-inter text-text-dark'>
        <span className='text-[48px] font-semibold leading-[1] tracking-[-0.02em] tablet:text-[60px]'>
          {managedItPricing.price}
        </span>{' '}
        <span className='text-[16px] text-text-dark/65 tablet:text-[17px]'>
          {managedItPricing.unit}
        </span>
      </p>
      <p className={`mt-[16px] ${TEXT}`}>{managedItPricing.text}</p>
      <div className='mt-[20px] border-t border-text-dark/10 pt-[18px]'>
        <h4 className={LABEL}>{managedItSla.title}</h4>
        <p className={`mt-[10px] ${TEXT}`}>{managedItSla.text}</p>
      </div>
    </div>
    <div className={CARD}>
      <h3 className={LABEL}>{managedItPricing.includedTitle}</h3>
      <BulletList items={managedItPricing.included} className='mt-[16px]' />
    </div>
    <div className={CARD}>
      <h3 className={LABEL}>{managedItPricing.separateTitle}</h3>
      <BulletList items={managedItPricing.separate} className='mt-[16px]' />
    </div>
  </div>
);
