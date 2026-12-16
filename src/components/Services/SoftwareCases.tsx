import { getPublicImageAspect } from '@/src/utils/publicImageSize';
import { FeaturedCaseCard } from '../Main/FeaturedCases/FeaturedCaseCard';
import { FEATURED_CASES } from '../Main/FeaturedCases/FeaturedCases';

// Non-sports cases in the order of the brief: field service, fintech, biotech.
const CASE_ORDER = ['personiway', 'jedipay', 'regfo'];
const cases = CASE_ORDER.map((slug) =>
  FEATURED_CASES.find((item) => item.slug === slug),
).filter((item) => item !== undefined);

/** Software case cards, shared by the home page and the software page. */
export const SoftwareCases = () => (
  <div className='grid grid-cols-1 gap-[24px] tablet:grid-cols-2 desktop:grid-cols-3'>
    {cases.map((item) => (
      <FeaturedCaseCard
        key={item.slug}
        data={item}
        bannerAspect={getPublicImageAspect(item.bannerImage)}
      />
    ))}
  </div>
);
