import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { checkAchievements } from '@/lib/achievements';

// POST /api/games/[slug]/favorite — Toggle favorite
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Sign in to favorite games' }, { status: 401 });
    }

    const { slug } = await params;
    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const existing = await prisma.favorite.findUnique({
      where: { userId_gameId: { userId: session.user.id, gameId: game.id } },
    });

    if (existing) {
      await prisma.favorite.delete({ where: { id: existing.id } });
      return NextResponse.json({ favorited: false });
    } else {
      await prisma.favorite.create({
        data: { userId: session.user.id, gameId: game.id },
      });

      // Check achievements
      const unlocked = await checkAchievements(session.user.id);
      return NextResponse.json({ favorited: true, achievementsUnlocked: unlocked });
    }
  } catch (error) {
    console.error('Favorite error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// GET /api/games/[slug]/favorite — Check if favorited
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ favorited: false });
    }

    const { slug } = await params;
    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) return NextResponse.json({ favorited: false });

    const fav = await prisma.favorite.findUnique({
      where: { userId_gameId: { userId: session.user.id, gameId: game.id } },
    });

    return NextResponse.json({ favorited: !!fav });
  } catch (error) {
    console.error('Get favorite error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
