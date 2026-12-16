import { Case } from '@/src/utils/getCaseMetadata';
import dynamic from 'next/dynamic';

const DynamicCasesCard = dynamic(() =>
  import('../CaseCard/CaseCard').then((mod) => mod.CaseCard),
);

// Cards visible above the fold at the widest (3-column) layout
const FIRST_ROW_CARDS = 3;

// The page passes the cases in display order (see orderCases in caseSeo.ts)
export const CasesGrid = ({ cases }: { cases: Case[] }) => {
  return (
    <div className='grid grid-cols-1 gap-[40px] tablet:grid-cols-2 desktop:grid-cols-3'>
      {cases.map((item, index) => (
        <DynamicCasesCard
          key={item.title}
          data={item}
          eager={index < FIRST_ROW_CARDS}
        />
      ))}
    </div>
  );
};
