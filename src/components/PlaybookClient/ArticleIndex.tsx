import { Post } from '@/src/utils/types';
import Link from 'next/link';

// The article list above it is paginated in the browser, so its pages have
// no addresses and only the first eight articles are in the HTML. This index
// gives every article a plain link that search engines can follow.

const GROUPS: { title: string; category: string }[] = [
  { title: 'Expertise', category: 'expertise' },
  { title: 'Insights', category: 'insights' },
];

export const ArticleIndex = ({ posts }: { posts: Post[] }) => (
  <section className='mt-[56px] border-t border-text-dark/10 pt-[40px] text-text-dark'>
    <h2 className='font-inter text-[24px] font-semibold leading-[1.2] tablet:text-[30px]'>
      All articles
    </h2>
    {GROUPS.map((group) => ({
      ...group,
      posts: posts.filter(
        (post) => post.category?.toLowerCase() === group.category,
      ),
    }))
      // A category page passes only its own articles: skip the empty group.
      .filter((group) => group.posts.length > 0)
      .map((group) => (
        <div key={group.category} className='mt-[28px]'>
          <h3 className='font-inter text-[18px] font-semibold'>
            {group.title}
          </h3>
          <ul className='mt-[14px] grid grid-cols-1 gap-x-[40px] gap-y-[10px] laptop:grid-cols-2'>
            {group.posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/playbook/${group.category}/${post.slug}`}
                  prefetch={false}
                  className='font-inter text-[15px] leading-[1.45] text-text-dark/75 underline-offset-4 hover:text-main-blue hover:underline tablet:text-[16px]'
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
  </section>
);
