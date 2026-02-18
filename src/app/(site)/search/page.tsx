import { Metadata } from 'next';
import { GradientText } from '@/components/ui';
import { GameGrid } from '@/components/game/GameGrid';
import { SearchBar } from '@/components/search/SearchBar';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { searchGames } from '@/lib/search';
import { getTrendingGames } from '@/lib/games';

export const metadata: Metadata = {
  title: 'Search Games',
  description: 'Search through our collection of free HTML5 games.',
};

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await searchParams;
  const query = sp.q || '';
  const results = query ? await searchGames(query, sp.category) : [];
  const trending = !query ? await getTrendingGames() : [];

  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'Search' }]} />
        </div>

        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-6">
            <GradientText>Search</GradientText> Games
          </h1>

          <div className="max-w-2xl">
            <SearchBar defaultValue={query} autoFocus large />
          </div>
        </div>

        {/* Results */}
        {query ? (
          <div>
            <div className="mb-6">
              <p className="text-sm text-slate-500">
                {results.length > 0 ? (
                  <>
                    Found <span className="text-white font-medium">{results.length}</span> results
                    for &ldquo;<span className="text-brand-300">{query}</span>&rdquo;
                  </>
                ) : (
                  <>
                    No results for &ldquo;<span className="text-brand-300">{query}</span>&rdquo;
                  </>
                )}
              </p>
            </div>

            {results.length > 0 ? (
              <GameGrid games={results} columns={4} />
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-surface-700 flex items-center justify-center">
                  <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-1">
                  No games found
                </h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Try different keywords or browse our categories to find what
                  you&apos;re looking for.
                </p>
              </div>
            )}
          </div>
        ) : (
          <div>
            <h2 className="font-heading text-xl font-semibold text-white mb-6">
              Trending Games
            </h2>
            <GameGrid games={trending} columns={4} />
          </div>
        )}
      </div>
    </div>
  );
}
