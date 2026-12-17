'use client';

import { COMPANY } from '@/src/data/company';
import { REQUEST_ID, requestAnchor } from '@/src/data/services/anchors';
import {
  ServiceChoice,
  ServiceFormContent,
  ServiceSlug,
} from '@/src/data/services/types';
import { trackLead } from '@/src/utils/analytics';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { cn } from '@/src/lib/utils';
import { Container } from '../shared/Container/Container';
import { PhoneLink } from './PhoneLink';

// Lead form of the service pages and the home page: name, company, email,
// phone and one free field; only name and email are required. The message
// goes to the same Telegram chat as the other site forms (Cloudflare Worker
// on /api/telegram), with the service and the page address. On the home page
// the visitor chooses the service first.

interface ServicePageProps {
  slug: ServiceSlug;
  serviceName: string;
  /** Slug of a city or industry page under the service page. */
  subPage?: string;
  choices?: undefined;
}

interface HomePageProps {
  choices: ServiceChoice[];
  slug?: undefined;
  serviceName?: undefined;
  subPage?: undefined;
}

type Props = {
  content: ServiceFormContent;
  /** Left column instead of the title and the phone, e.g. a calculator. */
  aside?: ReactNode;
  /** One more line for the lead message, e.g. the chosen team size. */
  note?: string;
} & (ServicePageProps | HomePageProps);

const FIELD =
  'w-full rounded-none border-b border-white/25 bg-transparent pb-3 font-inter text-base text-white outline-none transition-colors placeholder:text-white/50 focus:border-white mobile-big:text-xl';

const initial = { name: '', company: '', email: '', phone: '', need: '' };

export const ServiceLeadForm = ({
  slug,
  serviceName,
  content,
  subPage,
  choices,
  aside,
  note,
}: Props) => {
  const router = useRouter();
  const [values, setValues] = useState(initial);
  const [website, setWebsite] = useState(''); // honeypot, humans never see it
  const [privacy, setPrivacy] = useState(true);
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle');

  const [choice, setChoice] = useState('');

  // Buttons of the home page link to #request-<service>. The click listener
  // covers a second click on the same button, when the hash stays the same.
  useEffect(() => {
    if (!choices) return;
    const select = (hash: string) => {
      const match = choices.find(
        (item) => `#${requestAnchor(item.slug)}` === hash,
      );
      if (match) setChoice(match.slug);
    };
    const onHashChange = () => select(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest('a');
      if (link) select(link.hash);
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      document.removeEventListener('click', onClick);
    };
  }, [choices]);

  const set =
    (key: keyof typeof initial) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setValues((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // A city or industry page adds its own slug, so the thank-you page can
    // send the visitor back to it
    const service =
      choices?.find((item) => item.slug === choice) ??
      ({ slug, serviceName } as const);
    const thanks = `/thank-you?service=${service.slug}${subPage ? `&page=${subPage}` : ''}${choices ? '&from=home' : ''}`;
    if (website) {
      router.push(thanks);
      return;
    }
    setState('sending');

    try {
      const message = [
        `Service: ${service.serviceName}`,
        `Name: ${values.name}`,
        `Company: ${values.company || '-'}`,
        `Email: ${values.email}`,
        `Phone: ${values.phone || '-'}`,
        `Need: ${values.need || '-'}`,
        ...(note ? [note] : []),
        `Page: ${window.location.href}`,
      ].join('\n');

      const res = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });
      if (!res.ok) throw new Error(`Telegram request failed: ${res.status}`);

      trackLead({
        page: window.location.pathname,
        service: service.slug ?? '',
      });
      router.push(thanks);
    } catch (error) {
      console.error('Service lead form submission error:', error);
      setState('error');
    }
  };

  const sending = state === 'sending';

  return (
    <section
      id={REQUEST_ID}
      className='relative w-full scroll-mt-[100px] bg-white'
    >
      {choices?.map((item) => (
        <span
          key={item.slug}
          id={requestAnchor(item.slug)}
          aria-hidden='true'
          className='absolute top-0 scroll-mt-[100px]'
        />
      ))}
      <Container
        className={cn(
          'w-full',
          aside
            ? 'pb-[36px] tablet:pb-[44px]'
            : 'max-w-[1480px] px-[16px] py-[56px] tablet:max-w-[1480px] tablet:px-[40px] tablet:py-[80px] desktop:px-[40px]',
        )}
      >
        <div
          className={cn(
            'relative w-full overflow-hidden rounded-[24px]',
            !aside &&
              'shadow-[0_30px_80px_-50px_rgba(1,18,57,0.6)] desktop:mx-auto desktop:max-w-[1400px]',
          )}
          style={{
            background:
              'linear-gradient(160deg,#12296b 0%,#0c1f5a 55%,#081640 100%)',
          }}
        >
          <div
            className={cn(
              'relative grid grid-cols-1 gap-[40px] px-[20px] py-[40px] mobile-big:px-[40px] tablet:px-[48px]',
              aside
                ? 'laptop:grid-cols-2 laptop:gap-[80px]'
                : 'tablet:py-[56px] laptop:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] laptop:gap-[64px] desktop:px-[72px] desktop:py-[72px]',
            )}
          >
            {aside ? (
              <div>{aside}</div>
            ) : (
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
            )}

            {/* method=post: a submit before hydration must not put the fields into the URL */}
            <form
              method='post'
              onSubmit={handleSubmit}
              className='grid grid-cols-1 gap-x-[40px] gap-y-[28px] tablet:grid-cols-2'
            >
              {aside && (
                <div className='tablet:col-span-2'>
                  <h2 className='font-inter text-[22px] font-semibold leading-[1.25] text-white tablet:text-[26px]'>
                    {content.title}
                  </h2>
                  <p className='mt-[8px] font-inter text-[16px] leading-[1.5] text-white/75'>
                    {content.subtitle}
                  </p>
                </div>
              )}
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
                value={`/${[slug, subPage].filter(Boolean).join('/')}`}
              />

              {choices && (
                <fieldset className='tablet:col-span-2'>
                  <legend className='font-inter text-[16px] text-white/70 tablet:text-[17px]'>
                    What do you need? *
                  </legend>
                  <div className='mt-[12px] flex flex-wrap gap-[10px]'>
                    {choices.map((item) => (
                      <label
                        key={item.slug}
                        className='relative cursor-pointer rounded-full border border-white/40 px-[20px] py-[10px] font-inter text-[16px] font-medium text-white transition-colors focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-2 focus-within:ring-offset-[#0c1f5a] hover:border-white has-[:checked]:border-white has-[:checked]:bg-white has-[:checked]:text-[#0c1f5a]'
                      >
                        <input
                          type='radio'
                          name='service'
                          value={item.slug}
                          checked={choice === item.slug}
                          onChange={() => setChoice(item.slug)}
                          className='absolute inset-0 cursor-pointer opacity-0'
                          required
                        />
                        {item.label}
                      </label>
                    ))}
                  </div>
                </fieldset>
              )}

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
                className={`${FIELD} max-h-[260px] resize-none [field-sizing:content] tablet:col-span-2`}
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
                    prefetch={false}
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
                  className='w-fit shrink-0 rounded-full bg-white px-[40px] py-[14px] font-inter text-[16px] font-semibold text-[#0c1f5a] transition-colors hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50 tablet:whitespace-nowrap'
                >
                  {sending ? 'Sending…' : content.submit}
                </button>
                {aside && (
                  <span className='font-inter text-[16px] text-white/70'>
                    or call{' '}
                    <PhoneLink
                      place='form'
                      className='font-semibold text-white underline-offset-4 hover:underline'
                    />
                  </span>
                )}
              </div>
              <p
                aria-live='polite'
                className='-mt-[12px] font-inter text-[15px] tablet:col-span-2'
              >
                {state === 'error' && (
                  <span className='text-[#ffb4a8]'>
                    Could not send the form. Please call us or email{' '}
                    {COMPANY.email}.
                  </span>
                )}
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};
