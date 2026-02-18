import categoriesData from '@/data/categories.json';
import gamesData from '@/data/games.json';
import type { Category } from '@/types/game';
import type { Game } from '@/types/game';

const categories: Category[] = categoriesData as unknown as Category[];
const games: Game[] = gamesData as unknown as Game[];

function withGameCounts(cats: Category[]): Category[] {
  return cats.map((cat) => ({
    ...cat,
    gameCount: games.filter((g) => g.categories.includes(cat.slug)).length,
  }));
}

export async function getAllCategories(): Promise<Category[]> {
  return withGameCounts(categories);
}

export async function getCategoryBySlug(
  slug: string
): Promise<Category | undefined> {
  const cats = withGameCounts(categories);
  return cats.find((c) => c.slug === slug);
}
