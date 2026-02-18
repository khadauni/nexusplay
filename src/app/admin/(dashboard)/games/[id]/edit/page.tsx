'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { GameForm } from '@/components/admin/GameForm';
import type { Game, Category } from '@/types/game';

export default function EditGamePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [game, setGame] = useState<Game | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch(`/api/admin/games/${id}`).then((res) => {
        if (!res.ok) throw new Error('Game not found');
        return res.json();
      }),
      fetch('/api/admin/categories').then((res) => res.json()),
    ])
      .then(([gameData, catsData]) => {
        setGame(gameData);
        setCategories(catsData);
      })
      .catch(() => {
        router.push('/admin/games');
      })
      .finally(() => setLoading(false));
  }, [id, router]);

  if (loading || !game) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Edit Game</h1>
        <div className="h-96 rounded-xl border border-white/[0.06] bg-white/[0.02] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Edit Game</h1>
        <p className="text-sm text-white/40 mt-1">
          Update &ldquo;{game.title}&rdquo;
        </p>
      </div>
      <GameForm initialData={game} categories={categories} />
    </div>
  );
}
