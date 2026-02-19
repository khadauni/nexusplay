import { prisma } from '@/lib/db';
import type { AchievementCategory, AchievementRarity } from '@prisma/client';

// Achievement definitions — these get seeded into the database
export const ACHIEVEMENT_DEFINITIONS = [
  // ============ GENERAL ============
  {
    slug: 'first-play',
    name: 'First Steps',
    description: 'Play your first game',
    icon: '🎮',
    xpReward: 10,
    rarity: 'COMMON' as AchievementRarity,
    category: 'GENERAL' as AchievementCategory,
    condition: { type: 'total_plays', threshold: 1 },
  },
  {
    slug: 'play-10',
    name: 'Getting Started',
    description: 'Play 10 games',
    icon: '🕹️',
    xpReward: 25,
    rarity: 'COMMON' as AchievementRarity,
    category: 'GENERAL' as AchievementCategory,
    condition: { type: 'total_plays', threshold: 10 },
  },
  {
    slug: 'play-50',
    name: 'Dedicated Gamer',
    description: 'Play 50 games',
    icon: '🏆',
    xpReward: 75,
    rarity: 'UNCOMMON' as AchievementRarity,
    category: 'GENERAL' as AchievementCategory,
    condition: { type: 'total_plays', threshold: 50 },
  },
  {
    slug: 'play-100',
    name: 'Gaming Legend',
    description: 'Play 100 games',
    icon: '👑',
    xpReward: 150,
    rarity: 'RARE' as AchievementRarity,
    category: 'GENERAL' as AchievementCategory,
    condition: { type: 'total_plays', threshold: 100 },
  },
  {
    slug: 'play-500',
    name: 'NexusPlay Veteran',
    description: 'Play 500 games',
    icon: '⭐',
    xpReward: 500,
    rarity: 'LEGENDARY' as AchievementRarity,
    category: 'GENERAL' as AchievementCategory,
    condition: { type: 'total_plays', threshold: 500 },
  },

  // ============ EXPLORER ============
  {
    slug: 'try-3-categories',
    name: 'Curious Player',
    description: 'Play games from 3 different categories',
    icon: '🔍',
    xpReward: 30,
    rarity: 'COMMON' as AchievementRarity,
    category: 'EXPLORER' as AchievementCategory,
    condition: { type: 'unique_categories', threshold: 3 },
  },
  {
    slug: 'try-all-categories',
    name: 'Explorer Supreme',
    description: 'Play games from every category',
    icon: '🗺️',
    xpReward: 200,
    rarity: 'EPIC' as AchievementRarity,
    category: 'EXPLORER' as AchievementCategory,
    condition: { type: 'unique_categories', threshold: 8 },
  },
  {
    slug: 'play-5-unique',
    name: 'Variety Gamer',
    description: 'Play 5 different games',
    icon: '🎲',
    xpReward: 20,
    rarity: 'COMMON' as AchievementRarity,
    category: 'EXPLORER' as AchievementCategory,
    condition: { type: 'unique_games', threshold: 5 },
  },

  // ============ SOCIAL ============
  {
    slug: 'first-rating',
    name: 'Critic',
    description: 'Rate your first game',
    icon: '⭐',
    xpReward: 15,
    rarity: 'COMMON' as AchievementRarity,
    category: 'SOCIAL' as AchievementCategory,
    condition: { type: 'total_ratings', threshold: 1 },
  },
  {
    slug: 'rate-10',
    name: 'Game Reviewer',
    description: 'Rate 10 games',
    icon: '📝',
    xpReward: 50,
    rarity: 'UNCOMMON' as AchievementRarity,
    category: 'SOCIAL' as AchievementCategory,
    condition: { type: 'total_ratings', threshold: 10 },
  },
  {
    slug: 'first-comment',
    name: 'Voice Heard',
    description: 'Write your first comment',
    icon: '💬',
    xpReward: 15,
    rarity: 'COMMON' as AchievementRarity,
    category: 'SOCIAL' as AchievementCategory,
    condition: { type: 'total_comments', threshold: 1 },
  },
  {
    slug: 'first-friend',
    name: 'Social Butterfly',
    description: 'Add your first friend',
    icon: '🤝',
    xpReward: 20,
    rarity: 'COMMON' as AchievementRarity,
    category: 'SOCIAL' as AchievementCategory,
    condition: { type: 'total_friends', threshold: 1 },
  },
  {
    slug: 'friend-5',
    name: 'Squad Goals',
    description: 'Have 5 friends',
    icon: '👥',
    xpReward: 50,
    rarity: 'UNCOMMON' as AchievementRarity,
    category: 'SOCIAL' as AchievementCategory,
    condition: { type: 'total_friends', threshold: 5 },
  },

  // ============ DEDICATED ============
  {
    slug: 'streak-3',
    name: 'On a Roll',
    description: 'Maintain a 3-day play streak',
    icon: '🔥',
    xpReward: 30,
    rarity: 'COMMON' as AchievementRarity,
    category: 'DEDICATED' as AchievementCategory,
    condition: { type: 'streak', threshold: 3 },
  },
  {
    slug: 'streak-7',
    name: 'Week Warrior',
    description: 'Maintain a 7-day play streak',
    icon: '🔥',
    xpReward: 75,
    rarity: 'UNCOMMON' as AchievementRarity,
    category: 'DEDICATED' as AchievementCategory,
    condition: { type: 'streak', threshold: 7 },
  },
  {
    slug: 'streak-30',
    name: 'Monthly Master',
    description: 'Maintain a 30-day play streak',
    icon: '💎',
    xpReward: 300,
    rarity: 'EPIC' as AchievementRarity,
    category: 'DEDICATED' as AchievementCategory,
    condition: { type: 'streak', threshold: 30 },
  },
  {
    slug: 'playtime-1h',
    name: 'Time Flies',
    description: 'Spend 1 hour playing games',
    icon: '⏰',
    xpReward: 25,
    rarity: 'COMMON' as AchievementRarity,
    category: 'DEDICATED' as AchievementCategory,
    condition: { type: 'total_playtime', threshold: 3600 },
  },
  {
    slug: 'playtime-10h',
    name: 'Marathon Runner',
    description: 'Spend 10 hours playing games',
    icon: '🏃',
    xpReward: 100,
    rarity: 'RARE' as AchievementRarity,
    category: 'DEDICATED' as AchievementCategory,
    condition: { type: 'total_playtime', threshold: 36000 },
  },

  // ============ COLLECTOR ============
  {
    slug: 'fav-1',
    name: 'Bookmarked',
    description: 'Add your first favorite game',
    icon: '❤️',
    xpReward: 10,
    rarity: 'COMMON' as AchievementRarity,
    category: 'COLLECTOR' as AchievementCategory,
    condition: { type: 'total_favorites', threshold: 1 },
  },
  {
    slug: 'fav-10',
    name: 'Game Collector',
    description: 'Have 10 favorite games',
    icon: '💖',
    xpReward: 40,
    rarity: 'UNCOMMON' as AchievementRarity,
    category: 'COLLECTOR' as AchievementCategory,
    condition: { type: 'total_favorites', threshold: 10 },
  },

  // ============ COMPETITIVE ============
  {
    slug: 'first-leaderboard',
    name: 'On the Board',
    description: 'Submit your first leaderboard score',
    icon: '📊',
    xpReward: 20,
    rarity: 'COMMON' as AchievementRarity,
    category: 'COMPETITIVE' as AchievementCategory,
    condition: { type: 'leaderboard_entries', threshold: 1 },
  },
  {
    slug: 'top-10',
    name: 'Top 10',
    description: 'Reach top 10 on any leaderboard',
    icon: '🥇',
    xpReward: 100,
    rarity: 'RARE' as AchievementRarity,
    category: 'COMPETITIVE' as AchievementCategory,
    condition: { type: 'leaderboard_top', threshold: 10 },
  },
];

// XP thresholds for each level
export function getXpForLevel(level: number): number {
  // Quadratic scaling: level 2 = 100, level 3 = 300, level 10 = 4500, level 20 = 19000
  return Math.floor(50 * level * level);
}

export function getLevelFromXp(xp: number): number {
  // Inverse of the formula above
  let level = 1;
  while (getXpForLevel(level + 1) <= xp) {
    level++;
  }
  return level;
}

// Check and unlock achievements for a user
export async function checkAchievements(userId: string): Promise<string[]> {
  const newlyUnlocked: string[] = [];

  // Get all achievements and user's current unlocked ones
  const [allAchievements, userAchievements] = await Promise.all([
    prisma.achievement.findMany(),
    prisma.userAchievement.findMany({
      where: { userId, isComplete: true },
      select: { achievementId: true },
    }),
  ]);

  const unlockedIds = new Set(userAchievements.map((ua) => ua.achievementId));
  const lockedAchievements = allAchievements.filter((a) => !unlockedIds.has(a.id));

  if (lockedAchievements.length === 0) return [];

  // Get user stats for checking conditions
  const [
    totalPlays,
    uniqueGames,
    uniqueCategories,
    totalRatings,
    totalComments,
    totalFriends,
    totalFavorites,
    totalPlaytime,
    leaderboardEntries,
    user,
  ] = await Promise.all([
    prisma.playSession.count({ where: { userId } }),
    prisma.playSession.groupBy({ by: ['gameId'], where: { userId } }).then((r) => r.length),
    prisma.playSession.findMany({
      where: { userId },
      select: { game: { select: { categories: { select: { category: { select: { slug: true } } } } } } },
    }).then((sessions) => {
      const cats = new Set<string>();
      sessions.forEach((s) => s.game.categories.forEach((gc) => cats.add(gc.category.slug)));
      return cats.size;
    }),
    prisma.rating.count({ where: { userId } }),
    prisma.comment.count({ where: { userId } }),
    prisma.friendship.count({ where: { OR: [{ senderId: userId }, { receiverId: userId }], status: 'ACCEPTED' } }),
    prisma.favorite.count({ where: { userId } }),
    prisma.playSession.aggregate({ where: { userId }, _sum: { duration: true } }).then((r) => r._sum.duration || 0),
    prisma.leaderboardEntry.count({ where: { userId } }),
    prisma.user.findUnique({ where: { id: userId }, select: { streak: true, xp: true, level: true } }),
  ]);

  if (!user) return [];

  const statsMap: Record<string, number> = {
    total_plays: totalPlays,
    unique_games: uniqueGames,
    unique_categories: uniqueCategories,
    total_ratings: totalRatings,
    total_comments: totalComments,
    total_friends: totalFriends,
    total_favorites: totalFavorites,
    total_playtime: totalPlaytime,
    streak: user.streak,
    leaderboard_entries: leaderboardEntries,
  };

  // Check each locked achievement
  for (const achievement of lockedAchievements) {
    const condition = achievement.condition as { type: string; threshold: number };
    const currentValue = statsMap[condition.type] ?? 0;

    if (currentValue >= condition.threshold) {
      // Unlock the achievement
      await prisma.userAchievement.upsert({
        where: { userId_achievementId: { userId, achievementId: achievement.id } },
        create: { userId, achievementId: achievement.id, isComplete: true, progress: condition.threshold },
        update: { isComplete: true, progress: condition.threshold },
      });

      // Award XP
      const newXp = user.xp + achievement.xpReward;
      const newLevel = getLevelFromXp(newXp);
      await prisma.user.update({
        where: { id: userId },
        data: {
          xp: newXp,
          level: newLevel,
        },
      });
      user.xp = newXp;
      user.level = newLevel;

      // Log activity
      await prisma.activity.create({
        data: {
          userId,
          type: 'ACHIEVEMENT_UNLOCKED',
          data: { achievementId: achievement.id, name: achievement.name, icon: achievement.icon },
        },
      });

      newlyUnlocked.push(achievement.slug);
    }
  }

  return newlyUnlocked;
}

// Update user's play streak
export async function updateStreak(userId: string): Promise<number> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { lastPlayedAt: true, streak: true, longestStreak: true },
  });

  if (!user) return 0;

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (user.lastPlayedAt) {
    const lastPlayed = new Date(user.lastPlayedAt);
    const lastPlayedDate = new Date(lastPlayed.getFullYear(), lastPlayed.getMonth(), lastPlayed.getDate());
    const diffDays = Math.floor((today.getTime() - lastPlayedDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      // Already played today, no streak change
      return user.streak;
    } else if (diffDays === 1) {
      // Consecutive day — increment streak
      const newStreak = user.streak + 1;
      await prisma.user.update({
        where: { id: userId },
        data: {
          streak: newStreak,
          longestStreak: Math.max(newStreak, user.longestStreak),
          lastPlayedAt: now,
        },
      });
      return newStreak;
    } else {
      // Streak broken — reset to 1
      await prisma.user.update({
        where: { id: userId },
        data: { streak: 1, lastPlayedAt: now },
      });
      return 1;
    }
  }

  // First time playing
  await prisma.user.update({
    where: { id: userId },
    data: { streak: 1, longestStreak: 1, lastPlayedAt: now },
  });
  return 1;
}
