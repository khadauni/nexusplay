import gamesData from '@/data/games.json';
import type { Game, SearchFilters } from '@/types/game';

const games: Game[] = gamesData as unknown as Game[];

export async function getAllGames(): Promise<Game[]> {
  return games;
}

export async function getGameBySlug(slug: string): Promise<Game | undefined> {
  return games.find((g) => g.slug === slug);
}

export async function getGamesByCategory(category: string): Promise<Game[]> {
  return games.filter((g) => g.categories.includes(category));
}

export async function getFeaturedGames(): Promise<Game[]> {
  return games.filter((g) => g.featured);
}

export async function getTrendingGames(): Promise<Game[]> {
  return games.filter((g) => g.isTrending);
}

export async function getRecentGames(limit = 8): Promise<Game[]> {
  return [...games]
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    )
    .slice(0, limit);
}

export async function getNewGames(): Promise<Game[]> {
  return games.filter((g) => g.isNew);
}

export async function getRelatedGames(
  game: Game,
  limit = 6
): Promise<Game[]> {
  const scored = games
    .filter((g) => g.id !== game.id)
    .map((g) => {
      let score = 0;
      game.categories.forEach((cat) => {
        if (g.categories.includes(cat)) score += 3;
      });
      game.tags.forEach((tag) => {
        if (g.tags.includes(tag)) score += 1;
      });
      if (g.gameType === game.gameType) score += 1;
      return { game: g, score };
    })
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, limit).map((s) => s.game);
}

export async function filterGames(filters: SearchFilters): Promise<Game[]> {
  let filtered = [...games];

  if (filters.category) {
    filtered = filtered.filter((g) => g.categories.includes(filters.category!));
  }

  if (filters.gameType) {
    filtered = filtered.filter((g) => g.gameType === filters.gameType);
  }

  if (filters.tags && filters.tags.length > 0) {
    filtered = filtered.filter((g) =>
      filters.tags!.some((tag) => g.tags.includes(tag))
    );
  }

  switch (filters.sort) {
    case 'popular':
      filtered.sort((a, b) => b.playCount - a.playCount);
      break;
    case 'newest':
      filtered.sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() -
          new Date(a.publishedAt).getTime()
      );
      break;
    case 'rating':
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    case 'title':
      filtered.sort((a, b) => a.title.localeCompare(b.title));
      break;
    default:
      filtered.sort((a, b) => b.playCount - a.playCount);
  }

  return filtered;
}

export async function getGameStats() {
  const totalGames = games.length;
  const totalPlays = games.reduce((sum, g) => sum + g.playCount, 0);
  const uniqueCategories = new Set(games.flatMap((g) => g.categories)).size;
  const avgRating = games.reduce((sum, g) => sum + g.rating, 0) / games.length;

  return {
    totalGames,
    totalPlays,
    uniqueCategories,
    avgRating: Math.round(avgRating * 10) / 10,
  };
}
