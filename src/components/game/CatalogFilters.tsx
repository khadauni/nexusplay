'use client';

import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { useCallback } from 'react';
import { cn } from '@/lib/utils';
import type { Category } from '@/types/game';

interface CatalogFiltersProps {
  categories: Category[];
}

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest First' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'title', label: 'Alphabetical' },
];

export function CatalogFilters({ categories }: CatalogFiltersProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCategory = searchParams.get('category') || '';
  const activeSort = searchParams.get('sort') || 'popular';
  const activeType = searchParams.get('type') || '';

  const updateFilter = useCallback(
    (key: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [router, pathname, searchParams]
  );

  return (
    <div className="space-y-4">
      {/* Category chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        <button
          onClick={() => updateFilter('category', '')}
          className={cn(
            'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
            !activeCategory
              ? 'bg-brand-300/15 text-brand-200 border border-brand-300/25'
              : 'bg-white/[0.03] text-slate-400 border border-white/[0.06] hover:bg-white/[0.06] hover:text-white'
          )}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.slug}
            onClick={() =>
              updateFilter(
                'category',
                activeCategory === cat.slug ? '' : cat.slug
              )
            }
            className={cn(
              'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
              activeCategory === cat.slug
                ? 'bg-brand-300/15 text-brand-200 border border-brand-300/25'
                : 'bg-white/[0.03] text-slate-400 border border-white/[0.06] hover:bg-white/[0.06] hover:text-white'
            )}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Sort and type filters */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Sort */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500">Sort:</span>
          <select
            value={activeSort}
            onChange={(e) => updateFilter('sort', e.target.value)}
            className="bg-surface-700 border border-white/[0.06] rounded-lg px-3 py-1.5 text-sm text-slate-300 focus:outline-none focus:ring-1 focus:ring-brand-300/50 appearance-none cursor-pointer"
          >
            {sortOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Type filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-500">Type:</span>
          {['', '2d', '3d'].map((type) => (
            <button
              key={type}
              onClick={() => updateFilter('type', activeType === type ? '' : type)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                activeType === type
                  ? 'bg-accent-electric/15 text-accent-neon border border-accent-electric/20'
                  : 'bg-white/[0.03] text-slate-400 border border-white/[0.06] hover:bg-white/[0.06]'
              )}
            >
              {type ? type.toUpperCase() : 'All'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
