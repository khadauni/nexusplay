'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { GlassCard } from '@/components/ui';
import { formatNumber } from '@/lib/utils';

interface LeaderboardEntry {
  id: string;
  score: number;
  submittedAt: string;
  user: {
    id: string;
    name: string | null;
    image: string | null;
    level: number;
  };
}

interface GameLeaderboardProps {
  slug: string;
}

export function GameLeaderboard({ slug }: GameLeaderboardProps) {
  const { data: session } = useSession();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [userRank, setUserRank] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [period, setPeriod] = useState<'ALL_TIME' | 'WEEKLY' | 'DAILY'>('ALL_TIME');

  useEffect(() => {
    async function fetchLeaderboard() {
      setIsLoading(true);
      try {
        const res = await fetch(`/api/games/${slug}/leaderboard?period=${period}&limit=10`);
        if (res.ok) {
          const data = await res.json();
          setEntries(data.entries);
          setUserRank(data.userRank);
        }
      } catch (error) {
        console.error('Leaderboard error:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchLeaderboard();
  }, [slug, period]);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return <span className="text-lg">🥇</span>;
    if (rank === 2) return <span className="text-lg">🥈</span>;
    if (rank === 3) return <span className="text-lg">🥉</span>;
    return <span className="text-sm font-mono text-slate-500">#{rank}</span>;
  };

  return (
    <GlassCard className="p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-base font-semibold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          Leaderboard
        </h2>
        <div className="flex gap-1">
          {(['ALL_TIME', 'WEEKLY', 'DAILY'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-2 py-1 text-[10px] font-medium rounded-md transition-colors ${
                period === p
                  ? 'bg-brand-300/20 text-brand-300'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {p === 'ALL_TIME' ? 'All' : p === 'WEEKLY' ? 'Week' : 'Day'}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-center gap-3 animate-pulse">
              <div className="w-6 h-6 rounded-full bg-white/[0.06]" />
              <div className="w-6 h-6 rounded-full bg-white/[0.06]" />
              <div className="flex-1 h-4 bg-white/[0.06] rounded" />
              <div className="w-16 h-4 bg-white/[0.06] rounded" />
            </div>
          ))}
        </div>
      ) : entries.length === 0 ? (
        <p className="text-sm text-slate-500 text-center py-6">
          No scores yet. Be the first!
        </p>
      ) : (
        <div className="space-y-2">
          {entries.map((entry, index) => {
            const rank = index + 1;
            const isCurrentUser = entry.user.id === session?.user?.id;

            return (
              <div
                key={entry.id}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  isCurrentUser
                    ? 'bg-brand-300/[0.08] border border-brand-300/20'
                    : 'hover:bg-white/[0.03]'
                }`}
              >
                <div className="w-8 text-center">{getRankBadge(rank)}</div>

                {entry.user.image ? (
                  <img src={entry.user.image} alt="" className="w-6 h-6 rounded-full" />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-brand-300/30 to-accent-electric/30 flex items-center justify-center text-[10px] font-bold text-white">
                    {(entry.user.name || '?')[0].toUpperCase()}
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <span className={`text-sm truncate ${isCurrentUser ? 'text-brand-300 font-medium' : 'text-slate-300'}`}>
                    {entry.user.name || 'Player'}
                  </span>
                  <span className="ml-1.5 text-[10px] text-slate-600">
                    Lv.{entry.user.level}
                  </span>
                </div>

                <span className="text-sm font-mono font-medium text-amber-400">
                  {formatNumber(entry.score)}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {/* User's rank if not in top 10 */}
      {userRank && userRank > 10 && (
        <div className="mt-3 pt-3 border-t border-white/[0.06]">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-brand-300/[0.05]">
            <span className="text-xs text-slate-500">Your rank:</span>
            <span className="text-sm font-medium text-brand-300">#{userRank}</span>
          </div>
        </div>
      )}
    </GlassCard>
  );
}
