import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { XP_REWARDS } from '@/lib/xp';
import { getLevelFromXp } from '@/lib/achievements';

// GET /api/user/daily-reward — Check daily reward status
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todayReward = await prisma.dailyReward.findFirst({
      where: {
        userId: session.user.id,
        claimedAt: { gte: today },
      },
    });

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { streak: true },
    });

    const streakBonus = (user?.streak || 0) * XP_REWARDS.STREAK_BONUS;
    const totalReward = XP_REWARDS.DAILY_LOGIN + streakBonus;

    return NextResponse.json({
      claimed: !!todayReward,
      streak: user?.streak || 0,
      reward: totalReward,
      baseReward: XP_REWARDS.DAILY_LOGIN,
      streakBonus,
    });
  } catch (error) {
    console.error('Daily reward check error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/user/daily-reward — Claim daily reward
export async function POST() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Check if already claimed
    const existing = await prisma.dailyReward.findFirst({
      where: {
        userId: session.user.id,
        claimedAt: { gte: today },
      },
    });

    if (existing) {
      return NextResponse.json({ error: 'Already claimed today' }, { status: 409 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { streak: true, xp: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const streakBonus = user.streak * XP_REWARDS.STREAK_BONUS;
    const totalReward = XP_REWARDS.DAILY_LOGIN + streakBonus;
    const newXp = user.xp + totalReward;
    const newLevel = getLevelFromXp(newXp);

    // Claim reward
    await prisma.dailyReward.create({
      data: {
        userId: session.user.id,
        day: user.streak,
        xpAwarded: totalReward,
      },
    });

    // Update user XP and level
    await prisma.user.update({
      where: { id: session.user.id },
      data: { xp: newXp, level: newLevel },
    });

    return NextResponse.json({
      claimed: true,
      xpAwarded: totalReward,
      newXp,
      newLevel,
      streak: user.streak,
    });
  } catch (error) {
    console.error('Claim daily reward error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
