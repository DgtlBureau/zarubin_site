'use client';

import { COMPANY } from '@/src/data/company';
import { REQUEST_ID } from '@/src/data/services/anchors';
import { ServiceFormContent, ServiceSlug } from '@/src/data/services/types';
import { trackLead } from '@/src/utils/analytics';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { PhoneLink } from './PhoneLink';

// Lead form of the service pages: name, company, email, phone and one free
// field; only name and email are required. The message goes to the same Telegram chat as the other site forms
// (Cloudflare Worker on /api/telegram), with the service and the page address.

interface Props {
  slug: ServiceSlug;
  serviceName: string;
  content: ServiceFormContent;
  /** Slug of a city or industry page under the service page. */
  subPage?: string;
}

const FIELD =
  'w-full rounded-none border-b border-white/25 bg-transparent pb-3 font-inter text-base text-white outline-none transition-colors placeholder:text-white/50 focus:border-white mobile-big:text-xl';

const initial = { name: '', company: '', email: '', phone: '', need: '' };

export const ServiceLeadForm = ({
  slug,
  serviceName,
  content,
  subPage,
}: Props) => {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [website, setWebsite] = useState(''); // honeypot, humans never see it
  const [privacy, setPrivacy] = useState(true);
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');

  const set =
    (key: keyof typeof initial) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // A city or industry page adds its own slug, so the thank-you page can
    // send the visitor back to it
    const thanks = `/thank-you?service=${slug}${subPage ? `&page=${subPage}` : ''}`;
    if (website) {
      router.push(thanks);
      return;
    }
    setState('sending');

    try {
      const message = [
        `Service: ${serviceName}`,
        `Name: ${values.name}`,
        `Company: ${values.company || '-'}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone || '-'}`,
        `Need: ${values.need || '-'}`,
        `Page: ${window.location.href}`,
      ].join('\n');

      const res = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) throw new Error(`Telegram request failed: ${res.status}`);

      trackLead({ page: window.location.pathname, service: slug });
      router.push(thanks);
    } catch (error) {
      console.error('Service lead form submission error:', error);
      setState('error');
    }
  };

  const sending = state === 'sending';

  return (
    <section id={REQUEST_ID} className='w-full scroll-mt-[100px] bg-white'>
      <div className='mx-auto w-full max-w-[1480px] px-[16px] py-[56px] tablet:px-[40px] tablet:py-[80px]'>
        <div
          className='relative w-full overflow-hidden rounded-[24px] shadow-[0_30px_80px_-50px_rgba(1,18,57,0.6)] desktop:mx-auto desktop:max-w-[1400px]'
          style={{
            background:
              'linear-gradient(160deg,#12296b 0%,#0c1f5a 55%,#081640 100%)',
          }}
        >
          <div className='relative grid grid-cols-1 gap-[40px] px-[20px] py-[40px] mobile-big:px-[40px] tablet:px-[48px] tablet:py-[56px] laptop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] laptop:gap-[64px] desktop:px-[72px] desktop:py-[72px]'>
            <div>
              <h2 className='font-inter text-[27px] font-light leading-[1.2] text-white tablet:text-[36px] desktop:text-[44px] desktop:leading-[1.15]'>
                {content.title}
              </h2>
              <p className='mt-[14px] font-inter text-[17px] leading-[1.5] text-white/70 tablet:text-[19px]'>
                {content.subtitle}
              </p>
              <p className='mt-[28px] font-inter text-[15px] text-white/60'>
                Or call us
              </p>
              <PhoneLink
                place='form'
                className='mt-[6px] block w-fit font-inter text-[24px] font-semibold text-white underline-offset-4 hover:underline tablet:text-[28px]'
              />
            </div>

            {/* method=post: a submit before hydration must not put the fields into the URL */}
            <form
              method='post'
              onSubmit={handleSubmit}
              className='grid grid-cols-1 gap-x-[40px] gap-y-[28px] tablet:grid-cols-2'
            >
              <div
                className='absolute left-[-9999px] top-auto h-px w-px overflow-hidden'
                aria-hidden='true'
              >
                <label htmlFor='service-form-website'>
                  Leave this field empty
                </label>
                <input
                  id='service-form-website'
                  type='text'
                  name='website'
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  tabIndex={-1}
                  autoComplete='off'
                />
              </div>
              <input
                type='hidden'
                name='page'
                value={subPage ? `/${slug}/${subPage}` : `/${slug}`}
              />

              <label className='sr-only' htmlFor='service-form-name'>
                Full name
              </label>
              <input
                id='service-form-name'
                type='text'
                name='name'
                autoComplete='name'
                placeholder='Full name *'
                maxLength={120}
                value={values.name}
                onChange={set('name')}
                className={FIELD}
                required
              />

              <label className='sr-only' htmlFor='service-form-company'>
                Company
              </label>
              <input
                id='service-form-company'
                type='text'
                name='company'
                autoComplete='organization'
                placeholder='Company'
                maxLength={120}
                value={values.company}
                onChange={set('company')}
                className={FIELD}
              />

              <label className='sr-only' htmlFor='service-form-email'>
                Work email
              </label>
              <input
                id='service-form-email'
                type='email'
                name='email'
                autoComplete='email'
                placeholder='Work email *'
                maxLength={160}
                value={values.email}
                onChange={set('email')}
                className={FIELD}
                required
              />

              <label className='sr-only' htmlFor='service-form-phone'>
                Phone
              </label>
              <input
                id='service-form-phone'
                type='tel'
                name='phone'
                autoComplete='tel'
                placeholder='Phone'
                maxLength={40}
                value={values.phone}
                onChange={set('phone')}
                className={FIELD}
              />

              <label className='sr-only' htmlFor='service-form-need'>
                What do you need
              </label>
              <textarea
                id='service-form-need'
                name='need'
                rows={2}
                maxLength={1500}
                placeholder={content.needPlaceholder}
                value={values.need}
                onChange={set('need')}
                className={`${FIELD} resize-none tablet:col-span-2`}
              />

              <label className='flex w-fit items-start gap-[12px] font-inter text-[16px] text-white tablet:col-span-2 tablet:text-[17px]'>
                <input
                  type='checkbox'
                  checked={privacy}
                  onChange={(e) => setPrivacy(e.target.checked)}
                  className='mt-[3px] h-[18px] w-[18px] shrink-0 cursor-pointer rounded-[4px] border border-white/60 bg-white/10 accent-white'
                  required
                />
                <span>
                  I agree to the{' '}
                  <Link
                    href='/policy'
                    target='_blank'
                    className='text-white/70 underline-offset-2 hover:text-white hover:underline'
                  >
                    processing of my personal data
                  </Link>{' '}
                  in accordance with the Privacy Policy
                </span>
              </label>

              <div className='flex flex-col gap-[14px] tablet:col-span-2 tablet:flex-row tablet:items-center'>
                <button
                  type='submit'
                  disabled={!privacy || sending}
                  className='w-fit rounded-full bg-white px-[40px] py-[14px] font-inter text-[16px] font-semibold text-[#0c1f5a] transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50'
                >
                  {sending ? 'Sending…' : content.submit}
                </button>
                <p aria-live='polite' className='font-inter text-[15px]'>
                  {state === 'error' && (
                    <span className='text-[#ffb4a8]'>
                      Could not send the form. Please call us or email{' '}
                      {COMPANY.email}.
                    </span>
                  )}
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
