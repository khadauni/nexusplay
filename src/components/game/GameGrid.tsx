import { GameCard } from './GameCard';
import type { Game } from '@/types/game';
import { cn } from '@/lib/utils';

interface GameGridProps {
  games: Game[];
  columns?: 3 | 4 | 5;
  className?: string;
}

const columnClasses = {
  3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  5: 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5',
};

export function GameGrid({ games, columns = 4, className }: GameGridProps) {
  if (games.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 mb-4 rounded-2xl bg-surface-700 flex items-center justify-center">
          <svg className="w-8 h-8 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <h3 className="text-lg font-heading font-semibold text-white mb-1">
          No games found
        </h3>
        <p className="text-sm text-slate-500">
          Try adjusting your filters or search terms
        </p>
      </div>
    );
  }

  return (
    <div className={cn('grid gap-5 md:gap-6', columnClasses[columns], className)}>
      {games.map((game, i) => (
        <GameCard key={game.id} game={game} index={i} />
      ))}
    </div>
  );
}
