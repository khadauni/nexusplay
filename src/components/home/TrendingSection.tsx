import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { GradientText } from '@/components/ui';
import { GameGrid } from '@/components/game/GameGrid';
import { getTrendingGames } from '@/lib/games';
import Link from 'next/link';

export async function TrendingSection() {
  const games = await getTrendingGames();

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
                Trending{' '}
                <GradientText>Right Now</GradientText>
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                The most popular games our community is playing
              </p>
            </div>
            <Link
              href="/games?sort=popular"
              className="hidden sm:flex items-center gap-1 text-sm text-brand-300 hover:text-brand-200 transition-colors font-medium"
            >
              View All
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </AnimatedSection>

        <GameGrid games={games} columns={4} />
      </div>
    </section>
  );
}
