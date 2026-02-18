'use client';

import { useState, useEffect } from 'react';
import { GameForm } from '@/components/admin/GameForm';
import type { Category } from '@/types/game';

export default function NewGamePage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-white">Add New Game</h1>
        <div className="h-96 rounded-xl border border-white/[0.06] bg-white/[0.02] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Add New Game</h1>
        <p className="text-sm text-white/40 mt-1">
          Upload a game bundle and configure metadata
        </p>
      </div>
      <GameForm categories={categories} />
    </div>
  );
}
