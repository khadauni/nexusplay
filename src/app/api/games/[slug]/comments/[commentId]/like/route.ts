import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

// POST /api/games/[slug]/comments/[commentId]/like — Toggle like on a comment
export async function POST(
  _request: Request,
  { params }: { params: Promise<{ slug: string; commentId: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Sign in to like comments' }, { status: 401 });
    }

    const { commentId } = await params;

    const existingLike = await prisma.commentLike.findUnique({
      where: { userId_commentId: { userId: session.user.id, commentId } },
    });

    if (existingLike) {
      // Unlike
      await prisma.commentLike.delete({ where: { id: existingLike.id } });
      const count = await prisma.commentLike.count({ where: { commentId } });
      return NextResponse.json({ liked: false, likeCount: count });
    } else {
      // Like
      await prisma.commentLike.create({
        data: { userId: session.user.id, commentId },
      });
      const count = await prisma.commentLike.count({ where: { commentId } });
      return NextResponse.json({ liked: true, likeCount: count });
    }
  } catch (error) {
    console.error('Like error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
