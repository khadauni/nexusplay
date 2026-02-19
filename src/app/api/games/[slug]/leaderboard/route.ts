import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

// GET /api/games/[slug]/leaderboard — Get leaderboard for a game
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const type = (searchParams.get('type') || 'HIGH_SCORE') as 'HIGH_SCORE' | 'FASTEST_TIME' | 'MOST_PLAYS' | 'LONGEST_SESSION';
    const period = (searchParams.get('period') || 'ALL_TIME') as 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ALL_TIME';
    const limit = Math.min(parseInt(searchParams.get('limit') || '50'), 100);

    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const leaderboard = await prisma.leaderboard.findUnique({
      where: { gameId_type_period: { gameId: game.id, type, period } },
      include: {
        entries: {
          include: {
            user: { select: { id: true, name: true, image: true, level: true } },
          },
          orderBy: { score: 'desc' },
          take: limit,
        },
      },
    });

    // Get current user's rank if logged in
    const session = await auth();
    let userEntry = null;
    let userRank = null;
    if (session?.user?.id && leaderboard) {
      userEntry = await prisma.leaderboardEntry.findUnique({
        where: {
          leaderboardId_userId: {
            leaderboardId: leaderboard.id,
            userId: session.user.id,
          },
        },
      });

      if (userEntry) {
        const higherScores = await prisma.leaderboardEntry.count({
          where: {
            leaderboardId: leaderboard.id,
            score: { gt: userEntry.score },
          },
        });
        userRank = higherScores + 1;
      }
    }

    return NextResponse.json({
      entries: leaderboard?.entries || [],
      userEntry,
      userRank,
      total: leaderboard?.entries.length || 0,
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/games/[slug]/leaderboard — Submit a score
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Sign in to submit scores' }, { status: 401 });
    }

    const { slug } = await params;
    const { score, type = 'HIGH_SCORE', metadata } = await request.json();

    if (typeof score !== 'number' || score < 0) {
      return NextResponse.json({ error: 'Invalid score' }, { status: 400 });
    }

    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    // Get or create ALL_TIME leaderboard
    const leaderboard = await prisma.leaderboard.upsert({
      where: { gameId_type_period: { gameId: game.id, type, period: 'ALL_TIME' } },
      create: { gameId: game.id, name: type === 'HIGH_SCORE' ? 'High Score' : type, type, period: 'ALL_TIME' },
      update: {},
    });

    // Submit or update score (only if higher)
    const existing = await prisma.leaderboardEntry.findUnique({
      where: { leaderboardId_userId: { leaderboardId: leaderboard.id, userId: session.user.id } },
    });

    let entry;
    let isNewBest = false;

    if (!existing || score > existing.score) {
      entry = await prisma.leaderboardEntry.upsert({
        where: { leaderboardId_userId: { leaderboardId: leaderboard.id, userId: session.user.id } },
        create: { leaderboardId: leaderboard.id, userId: session.user.id, score, metadata },
        update: { score, metadata },
      });
      isNewBest = true;

      // Log high score activity
      await prisma.activity.create({
        data: {
          userId: session.user.id,
          type: 'HIGH_SCORE',
          data: { gameId: game.id, slug, score },
        },
      });
    } else {
      entry = existing;
    }

    // Get user's rank
    const higherScores = await prisma.leaderboardEntry.count({
      where: { leaderboardId: leaderboard.id, score: { gt: entry.score } },
    });
    const rank = higherScores + 1;

    return NextResponse.json({
      entry,
      rank,
      isNewBest,
    });
  } catch (error) {
    console.error('Submit score error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
