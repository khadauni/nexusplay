export interface GameControls {
  type: ('keyboard' | 'mouse' | 'touch' | 'gamepad')[];
  keyboardControls?: Record<string, string>;
}

export interface Game {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  instructions: string;
  categories: string[];
  tags: string[];
  gameType: '2d' | '3d';
  thumbnail: string;
  coverImage: string;
  screenshots: string[];
  developer: string;
  version: string;
  publishedAt: string;
  updatedAt: string;
  controls: GameControls;
  minWidth?: number;
  aspectRatio?: string;
  playCount: number;
  rating: number;
  ratingCount: number;
  featured: boolean;
  isNew: boolean;
  isTrending: boolean;
  bundlePath: string;
  bundleSize: number;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  gameCount: number;
}

export interface SearchFilters {
  category?: string;
  gameType?: '2d' | '3d';
  tags?: string[];
  sort?: 'popular' | 'newest' | 'rating' | 'title';
}
