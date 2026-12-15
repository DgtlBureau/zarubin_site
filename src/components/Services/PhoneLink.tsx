'use client';

import { COMPANY } from '@/src/data/company';
import { cn } from '@/src/lib/utils';
import { trackPhoneClick } from '@/src/utils/analytics';

interface PhoneLinkProps {
  /** Where the link is placed, sent with the click event (hero, form, footer). */
  place: string;
  className?: string;
  label?: string;
}

/** Company phone as a tel: link; the click is reported to analytics. */
export const PhoneLink = ({ place, className, label }: PhoneLinkProps) => (
  <a
    href={`tel:${COMPANY.phone}`}
    onClick={() => trackPhoneClick({ page: window.location.pathname, place })}
    className={cn('whitespace-nowrap', className)}
  >
    {label ?? COMPANY.phoneDisplay}
  </a>
);
