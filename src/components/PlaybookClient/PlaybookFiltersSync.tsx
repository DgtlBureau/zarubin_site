'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect } from 'react';

/** Query-string filters of the playbook: `?sub-category=`, `?tag=`, `?search-query=`. */
export interface PlaybookFilters {
  subCategory: string | null;
  tag: string | null;
  searchQuery: string | null;
}

export const NO_PLAYBOOK_FILTERS: PlaybookFilters = {
  subCategory: null,
  tag: null,
  searchQuery: null,
};

const FiltersReader = ({
  onChange,
}: {
  onChange: (filters: PlaybookFilters) => void;
}) => {
  const searchParams = useSearchParams();
  const subCategory = searchParams.get('sub-category');
  const tag = searchParams.get('tag');
  const searchQuery = searchParams.get('search-query');
  useEffect(() => {
    onChange({ subCategory, tag, searchQuery });
  }, [subCategory, tag, searchQuery, onChange]);
  return null;
};

/**
 * Reports the URL filters to its parent. useSearchParams() makes a static page
 * bail out to client rendering up to the nearest Suspense boundary, so it sits
 * in this render-nothing child with its own boundary: the cards and the
 * sidebar stay in the static HTML instead of appearing after hydration (which
 * delayed the LCP image and shifted the layout).
 */
export const PlaybookFiltersSync = ({
  onChange,
}: {
  onChange: (filters: PlaybookFilters) => void;
}) => (
  <Suspense fallback={null}>
    <FiltersReader onChange={onChange} />
  </Suspense>
);
