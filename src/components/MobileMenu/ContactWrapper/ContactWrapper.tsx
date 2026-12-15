import { COMPANY } from '@/src/data/company';
import Link from 'next/link';

export const ContactWrapper = () => {
  return (
    <div className={`flex flex-col gap-[20px]`}>
      <Link
        href={`mailto:${COMPANY.email}`}
        className={`font-inter text-[18px] font-bold leading-[1.1] text-white`}
      >
        {COMPANY.email}
      </Link>
    </div>
  );
};
