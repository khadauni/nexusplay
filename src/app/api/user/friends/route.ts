import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { checkAchievements } from '@/lib/achievements';

// GET /api/user/friends — Get friends list
export async function GET(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status') || 'ACCEPTED';

    const friendships = await prisma.friendship.findMany({
      where: {
        OR: [
          { senderId: session.user.id, status: status as 'PENDING' | 'ACCEPTED' },
          { receiverId: session.user.id, status: status as 'PENDING' | 'ACCEPTED' },
        ],
      },
      include: {
        sender: { select: { id: true, name: true, image: true, level: true, status: true, isOnline: true } },
        receiver: { select: { id: true, name: true, image: true, level: true, status: true, isOnline: true } },
      },
      orderBy: { updatedAt: 'desc' },
    });

    // Map to friend objects (exclude self from each friendship)
    const friends = friendships.map((f) => {
      const friend = f.senderId === session.user?.id ? f.receiver : f.sender;
      return {
        friendshipId: f.id,
        status: f.status,
        isPending: f.status === 'PENDING',
        isSender: f.senderId === session.user?.id,
        user: friend,
        createdAt: f.createdAt,
      };
    });

    return NextResponse.json({ friends });
  } catch (error) {
    console.error('Friends error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// POST /api/user/friends — Send friend request
export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { userId } = await request.json();
    if (!userId || userId === session.user.id) {
      return NextResponse.json({ error: 'Invalid user' }, { status: 400 });
    }

    // Check if friendship already exists
    const existing = await prisma.friendship.findFirst({
      where: {
        OR: [
          { senderId: session.user.id, receiverId: userId },
          { senderId: userId, receiverId: session.user.id },
        ],
      },
    });

    if (existing) {
      return NextResponse.json({ error: 'Friend request already exists' }, { status: 409 });
    }

    const friendship = await prisma.friendship.create({
      data: {
        senderId: session.user.id,
        receiverId: userId,
        status: 'PENDING',
      },
    });

    return NextResponse.json({ friendship }, { status: 201 });
  } catch (error) {
    console.error('Send friend request error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// PATCH /api/user/friends — Accept/reject friend request
export async function PATCH(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { friendshipId, action } = await request.json();
    if (!friendshipId || !['accept', 'reject'].includes(action)) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    });

    if (!friendship || friendship.receiverId !== session.user.id) {
      return NextResponse.json({ error: 'Friend request not found' }, { status: 404 });
    }

    if (action === 'accept') {
      await prisma.friendship.update({
        where: { id: friendshipId },
        data: { status: 'ACCEPTED' },
      });

      // Log activity for both users
      await prisma.activity.createMany({
        data: [
          { userId: friendship.senderId, type: 'FRIEND_ADDED', data: { friendId: session.user.id } },
          { userId: session.user.id, type: 'FRIEND_ADDED', data: { friendId: friendship.senderId } },
        ],
      });

      // Check achievements for both
      await Promise.all([
        checkAchievements(session.user.id),
        checkAchievements(friendship.senderId),
      ]);

      return NextResponse.json({ status: 'accepted' });
    } else {
      await prisma.friendship.delete({ where: { id: friendshipId } });
      return NextResponse.json({ status: 'rejected' });
    }
  } catch (error) {
    console.error('Friend request action error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// DELETE /api/user/friends — Remove friend
export async function DELETE(request: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { friendshipId } = await request.json();
    if (!friendshipId) {
      return NextResponse.json({ error: 'Friendship ID required' }, { status: 400 });
    }

    const friendship = await prisma.friendship.findUnique({
      where: { id: friendshipId },
    });

    if (
      !friendship ||
      (friendship.senderId !== session.user.id && friendship.receiverId !== session.user.id)
    ) {
      return NextResponse.json({ error: 'Friendship not found' }, { status: 404 });
    }

    await prisma.friendship.delete({ where: { id: friendshipId } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Remove friend error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
