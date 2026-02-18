import { NextResponse } from 'next/server';
import { getAdminStats } from '@/lib/admin/dataManager';

export async function GET() {
  try {
    const stats = getAdminStats();
    return NextResponse.json(stats);
  } catch (error) {
    console.error('Failed to get admin stats:', error);
    return NextResponse.json(
      { error: 'Failed to load statistics' },
      { status: 500 }
    );
  }
}
