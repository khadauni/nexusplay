'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { GlassCard } from '@/components/ui';

interface Achievement {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  rarity: string;
  category: string;
  unlocked: boolean;
  unlockedAt: string | null;
  progress: number;
}

const rarityColors: Record<string, string> = {
  COMMON: '#94a3b8',
  UNCOMMON: '#22c55e',
  RARE: '#3b82f6',
  EPIC: '#a855f7',
  LEGENDARY: '#fbbf24',
};

const categoryLabels: Record<string, string> = {
  GENERAL: 'General',
  SOCIAL: 'Social',
  EXPLORER: 'Explorer',
  DEDICATED: 'Dedication',
  COMPETITIVE: 'Competitive',
  COLLECTOR: 'Collector',
};

export default function AchievementsPage() {
  const { status } = useSession();
  const router = useRouter();
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [stats, setStats] = useState({ total: 0, unlocked: 0, totalXp: 0 });
  const [filter, setFilter] = useState<string>('ALL');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
      return;
    }
    if (status === 'authenticated') {
      fetch('/api/user/achievements')
        .then((res) => res.json())
        .then((data) => {
          setAchievements(data.achievements);
          setStats(data.stats);
        })
        .catch(console.error)
        .finally(() => setIsLoading(false));
    }
  }, [status, router]);

  const filtered = filter === 'ALL'
    ? achievements
    : filter === 'UNLOCKED'
      ? achievements.filter((a) => a.unlocked)
      : filter === 'LOCKED'
        ? achievements.filter((a) => !a.unlocked)
        : achievements.filter((a) => a.category === filter);

  const categories = ['ALL', 'UNLOCKED', 'LOCKED', ...Object.keys(categoryLabels)];

  if (isLoading) {
    return (
      <div className="pt-24 pb-12 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 animate-pulse space-y-4">
          <div className="h-8 w-48 bg-white/[0.06] rounded" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => <div key={i} className="h-32 rounded-xl bg-white/[0.06]" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-bold text-white">Achievements</h1>
          <p className="text-sm text-slate-400 mt-1">
            {stats.unlocked} of {stats.total} unlocked · {stats.totalXp.toLocaleString()} XP earned
          </p>

          {/* Progress bar */}
          <div className="mt-4 h-3 rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-300 to-accent-electric transition-all duration-500"
              style={{ width: `${stats.total > 0 ? (stats.unlocked / stats.total) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                filter === cat
                  ? 'bg-brand-300/20 text-brand-300'
                  : 'bg-white/[0.03] text-slate-500 hover:text-slate-300'
              }`}
            >
              {cat === 'ALL' ? 'All' : cat === 'UNLOCKED' ? 'Unlocked' : cat === 'LOCKED' ? 'Locked' : categoryLabels[cat] || cat}
            </button>
          ))}
        </div>

        {/* Achievements grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((achievement) => (
            <GlassCard
              key={achievement.id}
              className={`p-4 transition-all ${
                achievement.unlocked ? '' : 'opacity-50 grayscale'
              }`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl flex-shrink-0">{achievement.icon}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-white">{achievement.name}</h3>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: `${rarityColors[achievement.rarity]}20`,
                        color: rarityColors[achievement.rarity],
                      }}
                    >
                      {achievement.rarity}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{achievement.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-xs text-amber-400 font-medium">+{achievement.xpReward} XP</span>
                    {achievement.unlocked && achievement.unlockedAt && (
                      <span className="text-[10px] text-slate-600">
                        Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                {achievement.unlocked && (
                  <svg className="w-5 h-5 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
            </GlassCard>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-sm text-slate-500 py-12">No achievements in this category</p>
        )}
      </div>
    </div>
  );
}
