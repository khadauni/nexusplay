import { GradientText } from '@/components/ui';
import { GameGrid } from '@/components/game/GameGrid';
import { getRelatedGames } from '@/lib/games';
import type { Game } from '@/types/game';

interface RelatedGamesProps {
  game: Game;
}

export async function RelatedGames({ game }: RelatedGamesProps) {
  const related = await getRelatedGames(game, 4);

  if (related.length === 0) return null;

  return (
    <section className="py-12">
      <h2 className="font-heading text-xl sm:text-2xl font-bold text-white mb-6">
        You Might Also{' '}
        <GradientText>Like</GradientText>
      </h2>
      <GameGrid games={related} columns={4} />
    </section>
  );
}
