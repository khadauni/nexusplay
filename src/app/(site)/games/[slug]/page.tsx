import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { GamePlayer } from '@/components/game/GamePlayer';
import { GameInfo } from '@/components/game/GameInfo';
import { RelatedGames } from '@/components/game/RelatedGames';
import { ShareButtons } from '@/components/game/ShareButtons';
import { FavoriteButton } from '@/components/game/FavoriteButton';
import { StarRating } from '@/components/game/StarRating';
import { CommentsSection } from '@/components/game/CommentsSection';
import { GameLeaderboard } from '@/components/game/GameLeaderboard';
import { Breadcrumbs } from '@/components/shared/Breadcrumbs';
import { getGameBySlug, getAllGames } from '@/lib/games';

interface GamePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const games = await getAllGames();
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) return { title: 'Game Not Found' };

  return {
    title: `Play ${game.title}`,
    description: game.shortDescription,
    openGraph: {
      title: `Play ${game.title} | NexusPlay`,
      description: game.shortDescription,
      images: [{ url: game.coverImage }],
      type: 'website',
    },
    alternates: {
      canonical: `/games/${game.slug}`,
    },
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = await getGameBySlug(slug);
  if (!game) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.title,
    description: game.description,
    image: game.coverImage,
    genre: game.categories,
    gamePlatform: ['Web Browser'],
    applicationCategory: 'Game',
    operatingSystem: 'Any',
    playMode: 'SinglePlayer',
    url: `https://nexusplay.com/games/${game.slug}`,
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: game.rating,
      ratingCount: game.ratingCount,
      bestRating: 5,
      worstRating: 0,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-20 sm:pt-24 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: 'Games', href: '/games' },
                {
                  label: game.categories[0] || 'All',
                  href: `/categories/${game.categories[0] || ''}`,
                },
                { label: game.title },
              ]}
            />
          </div>

          {/* Game layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Game player - takes 2/3 on desktop */}
            <div className="lg:col-span-2 space-y-4">
              <GamePlayer game={game} />

              {/* Share, Rate & Favorite bar */}
              <div className="flex items-center justify-between flex-wrap gap-3 px-1">
                <div className="flex items-center gap-4 flex-wrap">
                  <ShareButtons
                    title={game.title}
                    url={`${process.env.NEXT_PUBLIC_SITE_URL || 'https://nexusplay.com'}/games/${game.slug}`}
                  />
                  <StarRating
                    slug={game.slug}
                    initialRating={game.rating}
                    ratingCount={game.ratingCount}
                  />
                </div>
                <FavoriteButton slug={game.slug} />
              </div>

              {/* Comments */}
              <CommentsSection slug={game.slug} />
            </div>

            {/* Game info + leaderboard - takes 1/3 on desktop */}
            <div className="lg:col-span-1 space-y-6">
              <GameInfo game={game} />
              <GameLeaderboard slug={game.slug} />
            </div>
          </div>

          {/* Related games */}
          <RelatedGames game={game} />
        </div>
      </div>
    </>
  );
}
