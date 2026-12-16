'use client';

import { ArticleCard } from '@/src/ui-kit/ArticleCard/ArticleCard';
import { NextPrevBtn } from '@/src/ui-kit/NextPrevBtn/NextPrevBtn';
import { MenuItems } from '@/src/utils/enums';
import { Post } from '@/src/utils/types';
import { useState } from 'react';
import { Swiper, SwiperClass, SwiperSlide } from 'swiper/react';
import { Container } from '../../shared/Container/Container';
import styles from './InsightsClient.module.css';

interface Props {
  posts: Post[];
  /** Section heading; "Insights" by default. */
  title?: string;
}

// Mirrored in InsightsClient.module.css for the pre-init (SSR) layout.
const insightsBreakpoints = {
  0: { slidesPerView: 1.13, spaceBetween: 20 },
  768: { slidesPerView: 1.56, spaceBetween: 40 },
  1200: { slidesPerView: 3, spaceBetween: 40 },
};

export const InsightsClient = ({ posts, title = 'Insights' }: Props) => {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);

  return (
    <div className='h-600 relative z-10 flex flex-col gap-[40px] pb-20'>
      <Container className='desktop-hard:px-[80px]'>
        <div className='flex items-center justify-between'>
          <h2 className='font-inter text-[14px] font-semibold uppercase tracking-[0.1em] text-white tablet:text-[15px]'>
            {title}
          </h2>
          <div className='hidden tablet:block'>
            <NextPrevBtn
              nextPage={() => swiper?.slideNext()}
              prevPage={() => swiper?.slidePrev()}
            />
          </div>
        </div>
      </Container>
      <Container className='flex max-w-full p-0 pl-[10px] tablet:p-0 tablet:pl-[40px] laptop:px-[40px] desktop-big:px-[80px]'>
        <Swiper
          className={styles.slider}
          spaceBetween={40}
          slidesPerView={3}
          breakpoints={insightsBreakpoints}
          onSwiper={setSwiper}
        >
          {posts.slice(0, 6).map((post, idx) => (
            <SwiperSlide key={idx}>
              <ArticleCard
                href={`/${MenuItems.PLAYBOOK.toLowerCase()}/${post.category.toLowerCase()}/${post.slug}`}
                title={post.title}
                description={post.description}
                tag={post.tag}
                image={post.image}
                imageAspect={post.imageAspect}
                downloadLink={post.downloadLink}
                showDownloadLink={post.subCategory === 'Research'}
                size='md'
                showTagsOverlay={false}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </div>
  );
};
