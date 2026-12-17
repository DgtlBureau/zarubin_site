import { PRICE_ID } from '@/src/data/services/anchors';
import { managedItMeta } from '@/src/data/services/managedIt';
import {
  Car,
  Code2,
  DatabaseBackup,
  FileKey,
  Headset,
  LucideIcon,
  Mail,
  Monitor,
  RefreshCw,
  UserPlus,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { Container } from '../shared/Container/Container';
import { TEXT_LINK } from './ServiceBlocks';

// What the monthly fee pays for and what it does not, in icons, under the
// calculator of a city or industry page. A short form of `managedItPricing`; the full
// list stays on the hub.

interface Item {
  icon: LucideIcon;
  label: string;
}

const COVERED: Item[] = [
  { icon: Headset, label: 'Help desk' },
  { icon: Mail, label: 'Email and accounts' },
  { icon: RefreshCw, label: 'Computer updates' },
  { icon: DatabaseBackup, label: 'Backup checks and test restores' },
  { icon: UserPlus, label: 'Accounts for new and departing staff' },
];

const SEPARATE: Item[] = [
  { icon: FileKey, label: 'Software licenses' },
  { icon: Monitor, label: 'Hardware' },
  { icon: Car, label: 'On-site visits' },
  { icon: Code2, label: 'Custom integrations' },
  { icon: Wrench, label: 'Projects, such as office moves' },
];

const Items = ({ title, items }: { title: string; items: Item[] }) => (
  <div>
    <h3 className='font-inter text-[18px] font-semibold text-text-dark'>
      {title}
    </h3>
    <ul className='mt-[16px] grid grid-cols-1 gap-x-[24px] gap-y-[12px] mobile-big:grid-cols-2'>
      {items.map(({ icon: Icon, label }) => (
        <li
          key={label}
          className='flex items-center gap-[12px] font-inter text-[16px] leading-[1.35] text-text-dark/80'
        >
          <Icon
            aria-hidden='true'
            className='h-[22px] w-[22px] shrink-0 text-main-blue'
            strokeWidth={1.75}
          />
          {label}
        </li>
      ))}
    </ul>
  </div>
);

export const PriceCovers = ({ note }: { note: string }) => (
  <section
    id={PRICE_ID}
    className='scroll-mt-[120px] bg-white pb-[48px] tablet:pb-[72px]'
  >
    <Container>
      <div className='grid grid-cols-1 gap-[32px] laptop:grid-cols-2 laptop:gap-[64px]'>
        <Items title='The monthly fee covers' items={COVERED} />
        <Items title='Billed separately' items={SEPARATE} />
      </div>
      <p className='mt-[28px] max-w-[760px] font-inter text-[15px] leading-[1.6] text-text-dark/65 tablet:text-[16px]'>
        {note}{' '}
        <Link href={`/${managedItMeta.slug}#${PRICE_ID}`} className={TEXT_LINK}>
          See everything the fee covers
        </Link>
      </p>
    </Container>
  </section>
);
