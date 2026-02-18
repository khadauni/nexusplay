'use client';

import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

interface RecentGame {
  slug: string;
  title: string;
  thumbnail: string;
  playedAt: string;
}

const MAX_RECENT = 20;

export function useRecentlyPlayed() {
  const [recentGames, setRecentGames, isLoaded] = useLocalStorage<RecentGame[]>(
    'nexusplay:recently-played',
    []
  );

  const addRecentGame = useCallback(
    (game: { slug: string; title: string; thumbnail: string }) => {
      setRecentGames((prev) => {
        const filtered = prev.filter((g) => g.slug !== game.slug);
        return [
          { ...game, playedAt: new Date().toISOString() },
          ...filtered,
        ].slice(0, MAX_RECENT);
      });
    },
    [setRecentGames]
  );

  return { recentGames, addRecentGame, isLoaded };
}
