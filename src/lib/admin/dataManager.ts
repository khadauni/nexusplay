import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import type { Game, Category } from '@/types/game';
import type { GameFormData, CategoryFormData } from './schemas';

const DATA_DIR = path.join(process.cwd(), 'src', 'data');
const GAMES_FILE = path.join(DATA_DIR, 'games.json');
const CATEGORIES_FILE = path.join(DATA_DIR, 'categories.json');

// ─── Atomic JSON Read/Write ─────────────────────────────────────────────────

function readJSON<T>(filePath: string): T[] {
  const raw = fs.readFileSync(filePath, 'utf-8');
  return JSON.parse(raw) as T[];
}

function writeJSON<T>(filePath: string, data: T[]): void {
  const tempPath = filePath + '.tmp';
  fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tempPath, filePath);
}

// ─── Games CRUD ─────────────────────────────────────────────────────────────

export function getAllGamesAdmin(): Game[] {
  return readJSON<Game>(GAMES_FILE);
}

export function getGameById(id: string): Game | undefined {
  const games = readJSON<Game>(GAMES_FILE);
  return games.find((g) => g.id === id);
}

export function getGameBySlug(slug: string): Game | undefined {
  const games = readJSON<Game>(GAMES_FILE);
  return games.find((g) => g.slug === slug);
}

export function createGame(
  data: GameFormData,
  files: { bundlePath: string; bundleSize: number; thumbnail: string; coverImage: string }
): Game {
  const games = readJSON<Game>(GAMES_FILE);
  const now = new Date().toISOString();

  const newGame: Game = {
    id: uuidv4(),
    slug: data.slug,
    title: data.title,
    description: data.description,
    shortDescription: data.shortDescription,
    instructions: data.instructions,
    categories: data.categories,
    tags: data.tags,
    gameType: data.gameType,
    thumbnail: files.thumbnail,
    coverImage: files.coverImage,
    screenshots: [],
    developer: data.developer,
    version: data.version,
    publishedAt: now,
    updatedAt: now,
    controls: {
      type: data.controls.type,
      keyboardControls: data.controls.keyboardControls,
    },
    minWidth: data.minWidth,
    aspectRatio: data.aspectRatio,
    playCount: 0,
    rating: 0,
    ratingCount: 0,
    featured: data.featured,
    isNew: data.isNew,
    isTrending: data.isTrending,
    bundlePath: files.bundlePath,
    bundleSize: files.bundleSize,
  };

  games.push(newGame);
  writeJSON(GAMES_FILE, games);
  return newGame;
}

export function updateGame(
  id: string,
  data: Partial<GameFormData>,
  files?: { bundlePath?: string; bundleSize?: number; thumbnail?: string; coverImage?: string }
): Game | null {
  const games = readJSON<Game>(GAMES_FILE);
  const index = games.findIndex((g) => g.id === id);
  if (index === -1) return null;

  const existing = games[index];
  const updated: Game = {
    ...existing,
    ...data,
    controls: data.controls
      ? { type: data.controls.type, keyboardControls: data.controls.keyboardControls }
      : existing.controls,
    thumbnail: files?.thumbnail || existing.thumbnail,
    coverImage: files?.coverImage || existing.coverImage,
    bundlePath: files?.bundlePath || existing.bundlePath,
    bundleSize: files?.bundleSize ?? existing.bundleSize,
    updatedAt: new Date().toISOString(),
  };

  games[index] = updated;
  writeJSON(GAMES_FILE, games);
  return updated;
}

export function deleteGame(id: string): boolean {
  const games = readJSON<Game>(GAMES_FILE);
  const index = games.findIndex((g) => g.id === id);
  if (index === -1) return false;

  games.splice(index, 1);
  writeJSON(GAMES_FILE, games);
  return true;
}

// ─── Categories CRUD ────────────────────────────────────────────────────────

export function getAllCategoriesAdmin(): Category[] {
  const categories = readJSON<Category>(CATEGORIES_FILE);
  const games = readJSON<Game>(GAMES_FILE);

  return categories.map((cat) => ({
    ...cat,
    gameCount: games.filter((g) => g.categories.includes(cat.slug)).length,
  }));
}

export function getCategoryById(id: string): Category | undefined {
  const categories = getAllCategoriesAdmin();
  return categories.find((c) => c.id === id);
}

export function createCategory(data: CategoryFormData): Category {
  const categories = readJSON<Category>(CATEGORIES_FILE);

  const newCategory: Category = {
    id: uuidv4(),
    slug: data.slug,
    name: data.name,
    description: data.description,
    icon: data.icon,
    color: data.color,
    gameCount: 0,
  };

  categories.push(newCategory);
  writeJSON(CATEGORIES_FILE, categories);
  return newCategory;
}

export function updateCategory(
  id: string,
  data: Partial<CategoryFormData>
): Category | null {
  const categories = readJSON<Category>(CATEGORIES_FILE);
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return null;

  const updated = { ...categories[index], ...data };
  categories[index] = updated;
  writeJSON(CATEGORIES_FILE, categories);

  // Return with game count
  const games = readJSON<Game>(GAMES_FILE);
  return {
    ...updated,
    gameCount: games.filter((g) => g.categories.includes(updated.slug)).length,
  };
}

export function deleteCategory(id: string): boolean {
  const categories = readJSON<Category>(CATEGORIES_FILE);
  const index = categories.findIndex((c) => c.id === id);
  if (index === -1) return false;

  categories.splice(index, 1);
  writeJSON(CATEGORIES_FILE, categories);
  return true;
}

// ─── Dashboard Stats ────────────────────────────────────────────────────────

export interface AdminStats {
  totalGames: number;
  totalCategories: number;
  featuredGames: number;
  totalPlays: number;
  avgRating: number;
  recentGames: Game[];
}

export function getAdminStats(): AdminStats {
  const games = readJSON<Game>(GAMES_FILE);
  const categories = readJSON<Category>(CATEGORIES_FILE);

  const totalPlays = games.reduce((sum, g) => sum + g.playCount, 0);
  const ratedGames = games.filter((g) => g.ratingCount > 0);
  const avgRating =
    ratedGames.length > 0
      ? ratedGames.reduce((sum, g) => sum + g.rating, 0) / ratedGames.length
      : 0;

  const recentGames = [...games]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 5);

  return {
    totalGames: games.length,
    totalCategories: categories.length,
    featuredGames: games.filter((g) => g.featured).length,
    totalPlays,
    avgRating: Math.round(avgRating * 10) / 10,
    recentGames,
  };
}
