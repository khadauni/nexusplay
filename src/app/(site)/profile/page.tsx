'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { GlassCard } from '@/components/ui';
import { getLevelTitle, getLevelColor } from '@/lib/xp';
import { formatDistanceToNow } from '@/lib/dateUtils';

interface ProfileData {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  bio: string | null;
  role: string;
  xp: number;
  level: number;
  streak: number;
  longestStreak: number;
  lastPlayedAt: string | null;
  createdAt: string;
  levelTitle: string;
  xpProgress: number;
  xpNeeded: number;
  _count: {
    favorites: number;
    ratings: number;
    comments: number;
    playHistory: number;
    achievements: number;
  };
}

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
      return;
    }

    if (status === 'authenticated') {
      fetch('/api/user/profile')
        .then((res) => res.json())
        .then((data) => {
          setProfile(data);
          setEditName(data.name || '');
          setEditBio(data.bio || '');
        })
        .catch(console.error);
    }
  }, [status, router]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: editName, bio: editBio }),
      });
      if (res.ok) {
        const data = await res.json();
        setProfile((prev) => prev ? { ...prev, name: data.name, bio: data.bio } : null);
        setIsEditing(false);
      }
    } catch (error) {
      console.error('Save profile error:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (status === 'loading' || !profile) {
    return (
      <div className="pt-24 pb-12 min-h-screen">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse space-y-6">
            <div className="h-48 rounded-2xl bg-white/[0.03]" />
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => <div key={i} className="h-24 rounded-xl bg-white/[0.03]" />)}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const levelColor = getLevelColor(profile.level);
  const xpPercent = profile.xpNeeded > 0 ? Math.min(100, (profile.xpProgress / profile.xpNeeded) * 100) : 0;

  return (
    <div className="pt-24 pb-12 min-h-screen">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Profile header */}
        <GlassCard className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              {profile.image ? (
                <img src={profile.image} alt="" className="w-24 h-24 rounded-2xl border-4" style={{ borderColor: levelColor }} />
              ) : (
                <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold text-white" style={{ background: `linear-gradient(135deg, ${levelColor}, #a855f7)` }}>
                  {(profile.name || '?')[0].toUpperCase()}
                </div>
              )}
              <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full text-xs font-bold text-white" style={{ backgroundColor: levelColor }}>
                Lv.{profile.level}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <input value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-white text-lg font-bold focus:outline-none focus:border-brand-300/30" maxLength={50} />
                  <textarea value={editBio} onChange={(e) => setEditBio(e.target.value)} className="w-full px-3 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-slate-300 text-sm focus:outline-none focus:border-brand-300/30 resize-none" rows={2} maxLength={500} placeholder="Tell us about yourself..." />
                  <div className="flex gap-2">
                    <button onClick={handleSave} disabled={isSaving} className="px-4 py-1.5 rounded-lg bg-brand-300/20 text-brand-300 text-sm font-medium hover:bg-brand-300/30 transition-colors">{isSaving ? 'Saving...' : 'Save'}</button>
                    <button onClick={() => setIsEditing(false)} className="px-4 py-1.5 rounded-lg bg-white/[0.05] text-slate-400 text-sm hover:text-white transition-colors">Cancel</button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="font-heading text-2xl font-bold text-white">{profile.name || 'Player'}</h1>
                    <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${levelColor}20`, color: levelColor }}>
                      {getLevelTitle(profile.level)}
                    </span>
                    <button onClick={() => setIsEditing(true)} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Edit</button>
                  </div>
                  {profile.bio && <p className="text-sm text-slate-400 mt-1">{profile.bio}</p>}
                  <p className="text-xs text-slate-600 mt-2">
                    Joined {formatDistanceToNow(profile.createdAt)}
                    {profile.lastPlayedAt && ` · Last played ${formatDistanceToNow(profile.lastPlayedAt)}`}
                  </p>
                </>
              )}

              {/* XP bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-slate-400">{profile.xp.toLocaleString()} XP</span>
                  <span className="text-slate-500">Level {profile.level + 1}: {(profile.xpProgress).toLocaleString()} / {profile.xpNeeded.toLocaleString()}</span>
                </div>
                <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${xpPercent}%`, backgroundColor: levelColor }} />
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          {[
            { label: 'Games Played', value: profile._count.playHistory, icon: '🎮' },
            { label: 'Achievements', value: profile._count.achievements, icon: '🏆' },
            { label: 'Day Streak', value: profile.streak, icon: '🔥' },
            { label: 'Favorites', value: profile._count.favorites, icon: '❤️' },
          ].map(({ label, value, icon }) => (
            <GlassCard key={label} className="p-4 text-center">
              <span className="text-2xl">{icon}</span>
              <p className="text-2xl font-bold text-white mt-1">{value}</p>
              <p className="text-xs text-slate-500">{label}</p>
            </GlassCard>
          ))}
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
          {[
            { label: 'View Achievements', href: '/profile/achievements', icon: '⭐', desc: `${profile._count.achievements} unlocked` },
            { label: 'My Favorites', href: '/profile/favorites', icon: '❤️', desc: `${profile._count.favorites} games` },
            { label: 'My Reviews', href: '/profile/reviews', icon: '📝', desc: `${profile._count.ratings} ratings` },
          ].map(({ label, href, icon, desc }) => (
            <a key={label} href={href}>
              <GlassCard className="p-4 hover:bg-white/[0.04] transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <p className="text-sm font-medium text-white">{label}</p>
                    <p className="text-xs text-slate-500">{desc}</p>
                  </div>
                </div>
              </GlassCard>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
