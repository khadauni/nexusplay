import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { checkAchievements } from '@/lib/achievements';

// POST /api/games/[slug]/rate — Rate a game (1-5)
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Sign in to rate games' }, { status: 401 });
    }

    const { slug } = await params;
    const { score } = await request.json();

    if (!score || score < 1 || score > 5) {
      return NextResponse.json({ error: 'Score must be between 1 and 5' }, { status: 400 });
    }

    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    // Upsert rating
    await prisma.rating.upsert({
      where: { userId_gameId: { userId: session.user.id, gameId: game.id } },
      create: { userId: session.user.id, gameId: game.id, score },
      update: { score },
    });

    // Recalculate game's average rating
    const aggregation = await prisma.rating.aggregate({
      where: { gameId: game.id },
      _avg: { score: true },
      _count: { score: true },
    });

    await prisma.game.update({
      where: { id: game.id },
      data: {
        rating: Math.round((aggregation._avg.score || 0) * 10) / 10,
        ratingCount: aggregation._count.score,
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: session.user.id,
        type: 'RATING_GIVEN',
        data: { gameId: game.id, slug, score },
      },
    });

    // Check achievements
    const unlocked = await checkAchievements(session.user.id);

    return NextResponse.json({
      rating: aggregation._avg.score,
      ratingCount: aggregation._count.score,
      userRating: score,
      achievementsUnlocked: unlocked,
    });
  } catch (error) {
    console.error('Rating error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// GET /api/games/[slug]/rate — Get user's rating for a game
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ userRating: null });
    }

    const { slug } = await params;
    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const rating = await prisma.rating.findUnique({
      where: { userId_gameId: { userId: session.user.id, gameId: game.id } },
      select: { score: true },
    });

    return NextResponse.json({ userRating: rating?.score || null });
  } catch (error) {
    console.error('Get rating error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
