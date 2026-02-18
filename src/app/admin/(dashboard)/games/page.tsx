'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { DataTable, Modal, type Column } from '@/components/admin/ui';
import type { Game } from '@/types/game';

export default function AdminGamesPage() {
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState<{
    open: boolean;
    game: Game | null;
    loading: boolean;
  }>({ open: false, game: null, loading: false });

  const fetchGames = () => {
    setLoading(true);
    fetch('/api/admin/games')
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleDelete = async () => {
    if (!deleteModal.game) return;
    setDeleteModal((s) => ({ ...s, loading: true }));

    try {
      const res = await fetch(
        `/api/admin/games/${deleteModal.game.id}`,
        { method: 'DELETE' }
      );
      if (!res.ok) throw new Error('Failed to delete game');

      toast.success(`"${deleteModal.game.title}" deleted`);
      setDeleteModal({ open: false, game: null, loading: false });
      fetchGames();
      router.refresh();
    } catch {
      toast.error('Failed to delete game');
      setDeleteModal((s) => ({ ...s, loading: false }));
    }
  };

  const columns: Column<Record<string, unknown>>[] = [
    {
      key: 'title',
      header: 'Game',
      sortable: true,
      render: (item) => {
        const game = item as unknown as Game;
        return (
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand-500/20 to-accent-electric/20 flex items-center justify-center text-lg overflow-hidden">
              {game.thumbnail ? (
                <img
                  src={game.thumbnail}
                  alt={game.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                '🎮'
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-white/90">{game.title}</p>
              <p className="text-xs text-white/40">/{game.slug}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'categories',
      header: 'Categories',
      render: (item) => {
        const game = item as unknown as Game;
        return (
          <div className="flex gap-1 flex-wrap">
            {game.categories.map((cat) => (
              <span
                key={cat}
                className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/[0.05] text-white/50"
              >
                {cat}
              </span>
            ))}
          </div>
        );
      },
    },
    {
      key: 'gameType',
      header: 'Type',
      render: (item) => {
        const game = item as unknown as Game;
        return (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-accent-cyan/10 text-accent-cyan">
            {game.gameType.toUpperCase()}
          </span>
        );
      },
    },
    {
      key: 'featured',
      header: 'Status',
      render: (item) => {
        const game = item as unknown as Game;
        return (
          <div className="flex gap-1 flex-wrap">
            {game.featured && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-yellow-500/10 text-yellow-400">
                Featured
              </span>
            )}
            {game.isNew && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-green-500/10 text-green-400">
                New
              </span>
            )}
            {game.isTrending && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-500/10 text-red-400">
                Trending
              </span>
            )}
          </div>
        );
      },
    },
    {
      key: 'playCount',
      header: 'Plays',
      sortable: true,
      render: (item) => {
        const game = item as unknown as Game;
        return (
          <span className="text-sm text-white/60">
            {game.playCount.toLocaleString()}
          </span>
        );
      },
    },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-white">Games</h1>
        <div className="h-96 rounded-xl border border-white/[0.06] bg-white/[0.02] animate-pulse" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Games</h1>
          <p className="text-sm text-white/40 mt-1">
            Manage your game catalog ({games.length} total)
          </p>
        </div>
        <Link
          href="/admin/games/new"
          className="px-4 py-2.5 rounded-lg text-sm font-medium text-white bg-gradient-to-r from-brand-500 to-accent-electric hover:opacity-90 transition-all shadow-lg shadow-brand-500/20"
        >
          + Add Game
        </Link>
      </div>

      <DataTable
        data={games as unknown as Record<string, unknown>[]}
        columns={columns}
        searchKey="title"
        emptyMessage="No games yet. Click 'Add Game' to get started."
        actions={(item) => {
          const game = item as unknown as Game;
          return (
            <>
              <Link
                href={`/admin/games/${game.id}/edit`}
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-white/60 hover:text-white hover:bg-white/[0.05] border border-white/[0.06] transition-all"
              >
                Edit
              </Link>
              <button
                onClick={() =>
                  setDeleteModal({ open: true, game, loading: false })
                }
                className="px-3 py-1.5 rounded-lg text-xs font-medium text-red-400/60 hover:text-red-400 hover:bg-red-500/[0.05] border border-red-500/[0.1] transition-all"
              >
                Delete
              </button>
            </>
          );
        }}
      />

      <Modal
        isOpen={deleteModal.open}
        onClose={() =>
          setDeleteModal({ open: false, game: null, loading: false })
        }
        onConfirm={handleDelete}
        title="Delete Game"
        description={`Are you sure you want to delete "${deleteModal.game?.title}"? This will remove all game files and cannot be undone.`}
        confirmLabel="Delete Game"
        variant="danger"
        loading={deleteModal.loading}
      />
    </div>
  );
}
