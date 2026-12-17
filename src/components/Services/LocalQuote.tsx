'use client';

import { MANAGED_IT_PRICE, managedItMeta } from '@/src/data/services/managedIt';
import { ManagedItLocalPage } from '@/src/data/services/types';
import { useState } from 'react';
import { ServiceLeadForm } from './ServiceLeadForm';
import { startingTotal, TeamPriceCalculator } from './TeamPriceCalculator';

// Price calculator and lead form of a city or industry page in one panel. The team
// size goes to the lead message, which also says when the slider was not moved.

const START = 25;

type Props = Pick<ManagedItLocalPage, 'name' | 'slug' | 'form'>;

export const LocalQuote = ({ name, slug, form }: Props) => {
  const [people, setPeople] = useState<number | null>(null);

  return (
    <ServiceLeadForm
      slug={managedItMeta.slug}
      serviceName={`${managedItMeta.serviceName}, ${name}`}
      subPage={slug}
      content={form}
      note={
        people === null
          ? `Team size: not chosen (slider left at ${START})`
          : `Team size: ${people} (from ${startingTotal(people)} per month)`
      }
      aside={
        <>
          <h2 className='font-inter text-[26px] font-semibold leading-[1.2] tracking-[-0.01em] text-white tablet:text-[32px]'>
            From {MANAGED_IT_PRICE} per user per month
          </h2>
          <p className='mb-[28px] mt-[10px] font-inter text-[16px] leading-[1.5] text-white/75'>
            Move the slider to see the starting price for your team.
          </p>
          <TeamPriceCalculator people={people ?? START} onChange={setPeople} />
          <p className='mt-[16px] font-inter text-[14px] leading-[1.5] text-white/70'>
            Software licenses, hardware, visits and projects are billed
            separately.
          </p>
        </>
      }
    />
  );
};
