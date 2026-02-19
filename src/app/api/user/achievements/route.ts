import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

// GET /api/user/achievements — Get user's achievements
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const [allAchievements, userAchievements] = await Promise.all([
      prisma.achievement.findMany({
        orderBy: [{ category: 'asc' }, { rarity: 'asc' }],
      }),
      prisma.userAchievement.findMany({
        where: { userId: session.user.id },
        select: { achievementId: true, unlockedAt: true, progress: true, isComplete: true },
      }),
    ]);

    const userAchievementMap = new Map(
      userAchievements.map((ua) => [ua.achievementId, ua])
    );

    const achievements = allAchievements.map((a) => {
      const ua = userAchievementMap.get(a.id);
      return {
        ...a,
        unlocked: ua?.isComplete || false,
        unlockedAt: ua?.unlockedAt || null,
        progress: ua?.progress || 0,
      };
    });

    const stats = {
      total: allAchievements.length,
      unlocked: userAchievements.filter((ua) => ua.isComplete).length,
      totalXp: allAchievements
        .filter((a) => userAchievementMap.get(a.id)?.isComplete)
        .reduce((sum, a) => sum + a.xpReward, 0),
    };

    return NextResponse.json({ achievements, stats });
  } catch (error) {
    console.error('Achievements error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
