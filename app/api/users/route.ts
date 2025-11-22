import { NextResponse } from 'next/server';
import { getAllUsers, getAllUsersWithPoints } from '@/lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includePoints = searchParams.get('includePoints') === 'true';

    if (includePoints) {
      const usersWithPoints = getAllUsersWithPoints();
      return NextResponse.json(usersWithPoints);
    }

    const users = getAllUsers();
    return NextResponse.json(users);
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}

