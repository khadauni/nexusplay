import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';

// GET /api/user/activity — Get activity feed (own + friends)
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = Math.min(parseInt(searchParams.get('limit') || '20'), 50);
    const feedType = searchParams.get('feed') || 'all'; // 'all', 'self', 'friends'

    let userIds: string[] = [session.user.id];

    if (feedType === 'friends' || feedType === 'all') {
      const friendships = await prisma.friendship.findMany({
        where: {
          OR: [
            { senderId: session.user.id, status: 'ACCEPTED' },
            { receiverId: session.user.id, status: 'ACCEPTED' },
          ],
        },
        select: { senderId: true, receiverId: true },
      });

      const friendIds = friendships.map((f) =>
        f.senderId === session.user?.id ? f.receiverId : f.senderId
      );

      if (feedType === 'friends') {
        userIds = friendIds;
      } else {
        userIds = [...userIds, ...friendIds];
      }
    }

    const [activities, total] = await Promise.all([
      prisma.activity.findMany({
        where: { userId: { in: userIds } },
        include: {
          user: { select: { id: true, name: true, image: true, level: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.activity.count({ where: { userId: { in: userIds } } }),
    ]);

    return NextResponse.json({
      activities,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('Activity feed error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
