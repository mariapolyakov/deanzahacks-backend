import { NextResponse } from 'next/server';
import { getAllUserPoints, getUserPointsByUserId, getUserPointsByChallengeId } from '@/lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const challengeId = searchParams.get('challengeId');

    if (userId) {
      const userPoints = getUserPointsByUserId(parseInt(userId, 10));
      return NextResponse.json(userPoints);
    }

    if (challengeId) {
      const userPoints = getUserPointsByChallengeId(parseInt(challengeId, 10));
      return NextResponse.json(userPoints);
    }

    const allUserPoints = getAllUserPoints();
    return NextResponse.json(allUserPoints);
  } catch (error) {
    console.error('Error fetching user points:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user points' },
      { status: 500 }
    );
  }
}

