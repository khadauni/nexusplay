import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { checkAchievements } from '@/lib/achievements';

// GET /api/games/[slug]/comments — Get comments for a game
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);

    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    const [comments, total] = await Promise.all([
      prisma.comment.findMany({
        where: { gameId: game.id, parentId: null }, // Top-level comments only
        include: {
          user: { select: { id: true, name: true, image: true, level: true } },
          replies: {
            include: {
              user: { select: { id: true, name: true, image: true, level: true } },
              _count: { select: { likes: true } },
            },
            orderBy: { createdAt: 'asc' },
            take: 3, // Show first 3 replies
          },
          _count: { select: { likes: true, replies: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.comment.count({ where: { gameId: game.id, parentId: null } }),
    ]);

    // If user is logged in, check which comments they've liked
    const session = await auth();
    let likedCommentIds: string[] = [];
    if (session?.user?.id) {
      const likes = await prisma.commentLike.findMany({
        where: {
          userId: session.user.id,
          commentId: { in: comments.flatMap((c) => [c.id, ...c.replies.map((r) => r.id)]) },
        },
        select: { commentId: true },
      });
      likedCommentIds = likes.map((l) => l.commentId);
    }

    return NextResponse.json({
      comments,
      likedCommentIds,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Get comments error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/games/[slug]/comments — Create a comment
export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Sign in to comment' }, { status: 401 });
    }

    const { slug } = await params;
    const { content, parentId } = await request.json();

    if (!content || content.trim().length < 2) {
      return NextResponse.json({ error: 'Comment too short' }, { status: 400 });
    }

    if (content.length > 2000) {
      return NextResponse.json({ error: 'Comment too long (max 2000 characters)' }, { status: 400 });
    }

    const game = await prisma.game.findUnique({ where: { slug }, select: { id: true } });
    if (!game) {
      return NextResponse.json({ error: 'Game not found' }, { status: 404 });
    }

    // Validate parent comment exists if replying
    if (parentId) {
      const parent = await prisma.comment.findUnique({ where: { id: parentId } });
      if (!parent || parent.gameId !== game.id) {
        return NextResponse.json({ error: 'Parent comment not found' }, { status: 404 });
      }
    }

    const comment = await prisma.comment.create({
      data: {
        userId: session.user.id,
        gameId: game.id,
        content: content.trim(),
        parentId: parentId || null,
      },
      include: {
        user: { select: { id: true, name: true, image: true, level: true } },
        _count: { select: { likes: true, replies: true } },
      },
    });

    // Log activity
    await prisma.activity.create({
      data: {
        userId: session.user.id,
        type: 'COMMENT_POSTED',
        data: { gameId: game.id, slug, commentId: comment.id },
      },
    });

    // Check achievements
    const unlocked = await checkAchievements(session.user.id);

    return NextResponse.json({ comment, achievementsUnlocked: unlocked }, { status: 201 });
  } catch (error) {
    console.error('Create comment error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
