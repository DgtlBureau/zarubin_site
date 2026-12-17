'use client';

import Arrow from '@/public/assets/images/icons/arrow.svg';
import { footerLinks } from '@/src/utils/footerLinks/footerLinks';
import Link from 'next/link';
import { useState } from 'react';

export const FooterLinks = () => {
  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean;
  }>({});

  const toggleExpand = (id: number) => {
    setExpandedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div>
      <ul className='grid grid-cols-2 gap-[19px] tablet:grid-cols-3 tablet:gap-[30px] desktop:grid-cols-6'>
        {footerLinks.map((item) => {
          const isExpanded = expandedItems[item.id] || false;
          const hasMore = item.links.length > 6;
          const firstLinks = item.links.slice(0, 6);
          const remainingLinks = item.links.slice(6);

          return (
            <li key={item.id}>
              <p className='font-inter text-[20px] font-bold'>{item.title}</p>
              <ul className='mt-[20px] flex flex-col gap-[12px]'>
                {firstLinks.map((el, idx) => (
                  <li key={`${item.id}-${idx}`}>
                    {el.link ? (
                      <Link
                        prefetch={false}
                        href={el.link}
                        className={`font-regular font-inter text-[16px] leading-[1.2] text-white/60 duration-300 hover:text-white`}
                      >
                        {el.name}
                      </Link>
                    ) : (
                      <p className='font-regular font-inter text-[16px] leading-[1.2] text-white/20'>
                        {el.name}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
              {/* Always in the HTML, so search engines see the links; hidden
                  from sight and from the tab order while collapsed */}
              {hasMore && (
                <div
                  className={`grid transition-[grid-template-rows,visibility] duration-300 ${isExpanded ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
                >
                  <ul className='flex min-h-0 flex-col gap-[12px] overflow-hidden before:block before:shrink-0'>
                    {remainingLinks.map((el, index) => (
                      <li key={index}>
                        {el.link ? (
                          <Link
                            prefetch={false}
                            href={el.link}
                            className={`font-regular font-inter text-[16px] leading-[1.2] text-white/60 duration-300 hover:text-white`}
                          >
                            {el.name}
                          </Link>
                        ) : (
                          <p className='font-regular font-inter text-[16px] leading-[1.2] text-white/20'>
                            {el.name}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {hasMore && (
                <button
                  type='button'
                  aria-expanded={isExpanded}
                  aria-label={`More links: ${item.title}`}
                  onClick={() => toggleExpand(item.id)}
                  className='mt-[10px]'
                >
                  <Arrow
                    className={`w-[24px] duration-300 ${isExpanded ? '-rotate-90' : 'rotate-90'}`}
                  />
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};
