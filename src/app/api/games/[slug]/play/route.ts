import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { checkAchievements, updateStreak } from '@/lib/achievements';

// POST /api/games/[slug]/play — Record a play session start
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const session = await auth();

    // Increment play count regardless of auth
    const game = await prisma.game.update({
      where: { slug },
      data: { playCount: { increment: 1 } },
      select: { id: true },
    });

    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    // If user is logged in, create a play session and update streak
    if (session?.user?.id) {
      const userId = session.user.id;

      const playSession = await prisma.playSession.create({
        data: {
          userId,
          gameId: game.id,
        },
      });

      // Update streak
      const streak = await updateStreak(userId);

      // Log activity
      await prisma.activity.create({
        data: {
          userId,
          type: 'GAME_PLAYED',
          data: { gameId: game.id, slug },
        },
      });

      // Check achievements in background
      const unlocked = await checkAchievements(userId);

      return NextResponse.json({
        sessionId: playSession.id,
        streak,
        achievementsUnlocked: unlocked,
      });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Play tracking error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/games/[slug]/play — End a play session (update duration/score)
export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { sessionId, duration, score } = await request.json();
    if (!sessionId) {
      return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
    }

    const playSession = await prisma.playSession.update({
      where: { id: sessionId, userId: session.user.id },
      data: {
        duration: duration || 0,
        score: score || null,
        endedAt: new Date(),
      },
      include: { game: { select: { id: true } } },
    });

    // Update total playtime on the game
    if (duration) {
      await prisma.game.update({
        where: { id: playSession.game.id },
        data: { totalPlayTime: { increment: duration } },
      });
    }

    // Check achievements again after session end
    const unlocked = await checkAchievements(session.user.id);

    return NextResponse.json({
      success: true,
      achievementsUnlocked: unlocked,
    });
  } catch (error) {
    console.error('Play session update error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
