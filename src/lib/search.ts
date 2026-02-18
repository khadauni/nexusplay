import Fuse from 'fuse.js';
import gamesData from '@/data/games.json';
import type { Game } from '@/types/game';

const games: Game[] = gamesData as unknown as Game[];

const fuse = new Fuse(games, {
  keys: [
    { name: 'title', weight: 0.4 },
    { name: 'shortDescription', weight: 0.2 },
    { name: 'tags', weight: 0.2 },
    { name: 'categories', weight: 0.1 },
    { name: 'developer', weight: 0.1 },
  ],
  threshold: 0.3,
  includeScore: true,
  minMatchCharLength: 2,
});

export async function searchGames(
  query: string,
  category?: string
): Promise<Game[]> {
  if (!query || query.trim().length < 2) {
    return [];
  }

  let results = fuse.search(query).map((r) => r.item);

  if (category) {
    results = results.filter((g) => g.categories.includes(category));
  }

  return results;
}

export async function getSearchSuggestions(query: string): Promise<string[]> {
  if (!query || query.trim().length < 1) return [];

  const results = fuse.search(query, { limit: 5 });
  return results.map((r) => r.item.title);
}
