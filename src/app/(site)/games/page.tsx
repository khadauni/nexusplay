import { Metadata } from 'next';
import { GradientText } from '@/components/ui';
import { GameGrid } from '@/components/game/GameGrid';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { CatalogFilters } from '@/components/game/CatalogFilters';
import { filterGames } from '@/lib/games';
import { getAllCategories } from '@/lib/categories';
import type { SearchFilters } from '@/types/game';

export const metadata: Metadata = {
  title: 'Browse All Games',
  description:
    'Explore our complete collection of free HTML5 games. Filter by category, type, and more.',
};

interface GamesPageProps {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const sp = await searchParams;
  const filters: SearchFilters = {
    category: sp.category,
    gameType: sp.type === '2d' || sp.type === '3d' ? sp.type : undefined,
    sort: (sp.sort as SearchFilters['sort']) || 'popular',
  };

  const [games, categories] = await Promise.all([
    filterGames(filters),
    getAllCategories(),
  ]);

  return (
    <div className="pt-20 sm:pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <div className="mb-6">
          <Breadcrumbs items={[{ label: 'Games' }]} />
        </div>

        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-white">
            Explore{' '}
            <GradientText>All Games</GradientText>
          </h1>
          <p className="mt-2 text-slate-500">
            Discover {games.length} amazing games ready to play
          </p>
        </div>

        {/* Filters */}
        <CatalogFilters categories={categories} />

        {/* Game grid */}
        <div className="mt-8">
          <GameGrid games={games} columns={4} />
        </div>
      </div>
    </div>
  );
}
