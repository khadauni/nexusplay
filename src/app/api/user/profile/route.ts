import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { getLevelTitle } from '@/lib/xp';
import { getXpForLevel } from '@/lib/achievements';

// GET /api/user/profile — Get current user's profile
export async function GET() {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        bio: true,
        role: true,
        xp: true,
        level: true,
        streak: true,
        longestStreak: true,
        lastPlayedAt: true,
        createdAt: true,
        _count: {
          select: {
            favorites: true,
            ratings: true,
            comments: true,
            playHistory: true,
            achievements: { where: { isComplete: true } },
          },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const xpForNextLevel = getXpForLevel(user.level + 1);
    const xpForCurrentLevel = getXpForLevel(user.level);

    return NextResponse.json({
      ...user,
      levelTitle: getLevelTitle(user.level),
      xpProgress: user.xp - xpForCurrentLevel,
      xpNeeded: xpForNextLevel - xpForCurrentLevel,
      xpForNextLevel,
    });
  } catch (error) {
    console.error('Profile error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/user/profile — Update profile
export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { name, bio } = await request.json();
    const updateData: Record<string, string> = {};

    if (name !== undefined) {
      if (name.length < 2 || name.length > 50) {
        return NextResponse.json({ error: 'Name must be 2-50 characters' }, { status: 400 });
      }
      updateData.name = name;
    }

    if (bio !== undefined) {
      if (bio.length > 500) {
        return NextResponse.json({ error: 'Bio must be under 500 characters' }, { status: 400 });
      }
      updateData.bio = bio;
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: updateData,
      select: { id: true, name: true, bio: true, image: true },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error('Update profile error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
