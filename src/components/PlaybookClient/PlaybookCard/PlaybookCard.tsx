'use client';

import defaultImg from '@/public/assets/images/banner/default_insights.webp';
import { MenuItems } from '@/src/utils/enums';
import { formattedDate } from '@/src/utils/formattedDate';
import {
  underscopeFormatter,
  underscopeReverter,
} from '@/src/utils/formatter/underscopeFormatter';
import { Post } from '@/src/utils/types';
import {
  aspectOf,
  coverSizes,
  CoverBox,
  WIDESCREEN,
} from '@/src/utils/imageSizes';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface IArticleProps {
  data: Post;
  /** Only the first card above the fold: its image is the page's LCP. */
  priority?: boolean;
  /** Current `?sub-category=` filter, kept in the tag links. */
  subCategory?: string | null;
  /** Current `?tag=` filter, highlighted among the tags. */
  activeTag?: string | null;
}

// Thumbnail box: 16:9 across the content width below laptop (the section
// pads 10px a side on phones, 40px from tablet); beside the text from laptop
// (min 360px, at most 420px wide; up to 1280px it is taller than 16:9).
const THUMB_BOXES: CoverBox[] = [
  { minWidth: 0, vw: 0.95, boxAspect: WIDESCREEN },
  { minWidth: 768, vw: 0.94, boxAspect: WIDESCREEN },
  { minWidth: 1200, px: 420, boxAspect: 1.36 },
  { minWidth: 1280, px: 420, boxAspect: WIDESCREEN },
];

export const PlaybookCard = ({
  data,
  priority = false,
  subCategory = null,
  activeTag: tag = null,
}: IArticleProps) => {
  const pathname = usePathname();
  const allSearchParams = `${subCategory ? `sub-category=${subCategory}&` : ''}`;

  const formatedDate = formattedDate(data.date);
  const tags = data.tag
    ? data.tag.split(',').filter((tag) => tag.trim() !== '')
    : [];

  return (
    <div className='group flex flex-col gap-[40px] laptop:flex-row'>
      <Link
        href={`/${MenuItems.PLAYBOOK.toLowerCase()}/${data.category.toLowerCase()}/${data.slug}`}
        className='relative aspect-[16/9] min-w-[360px] flex-1 overflow-hidden duration-300 group-hover:shadow-2xl laptop-big:max-h-[202px] desktop:h-[236px] desktop:max-w-[420px]'
      >
        <Image
          src={data.image || defaultImg}
          width={549}
          height={308}
          alt={data.title}
          sizes={coverSizes(
            data.image ? data.imageAspect : aspectOf(defaultImg),
            THUMB_BOXES,
          )}
          className='h-full w-full object-cover object-center duration-300'
          quality={80}
          priority={priority}
        />
        <div className='absolute inset-0 bg-text-dark opacity-0 transition-opacity duration-300 ease-in-out group-hover:opacity-30' />
      </Link>
      <div className='flex w-full flex-col gap-[20px] laptop-big:w-[70%]'>
        <h2 className='w-full font-unbound text-[18px] font-bold leading-[1.2] text-text-dark duration-300 group-hover:underline laptop-big:text-[24px]'>
          <Link
            href={`/${MenuItems.PLAYBOOK.toLowerCase()}/${data.category.toLowerCase()}/${data.slug}`}
          >
            {data.title}
          </Link>
        </h2>
        <p className='w-full font-inter text-[16px] leading-[1.2] text-text-dark'>
          <Link
            href={`/${MenuItems.PLAYBOOK.toLowerCase()}/${data.category.toLowerCase()}/${data.slug}`}
          >
            {data.description}
          </Link>
        </p>
        <div className='flex w-full flex-col-reverse items-start gap-[20px] '>
          <span className='whitespace-nowrap font-inter text-[14px] text-text-dark/60'>
            {formatedDate}
          </span>
          {tags && tags.length !== 0 && (
            <ul className='flex flex-wrap gap-[8px] desktop:gap-[24px]'>
              {tags.map((item) => (
                <li key={item} className='h-fit w-fit'>
                  <Link
                    href={`${pathname}?${allSearchParams}tag=${underscopeFormatter(item.trim())}`}
                    className={`border-text-text-dark/60 block rounded-[4px] border-[1px] p-[10px] font-inter text-[12px] font-bold capitalize transition-transform 
                      duration-300 ease-in-out hover:bg-gray-300 focus:outline-none active:scale-95 tablet:text-[16px] ${underscopeReverter(tag).toLowerCase() === item.trim().toLowerCase() ? 'bg-gray-300' : 'bg-gray-200'}`}
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};
