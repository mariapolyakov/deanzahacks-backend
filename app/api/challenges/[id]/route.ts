import { NextResponse } from 'next/server';
import { getSkillUpChallengeById, getSkillUpChallengeWithUserPoints } from '@/lib/data';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const challengeId = parseInt(id, 10);

    if (isNaN(challengeId)) {
      return NextResponse.json(
        { error: 'Invalid challenge ID' },
        { status: 400 }
      );
    }

    const { searchParams } = new URL(request.url);
    const includeUserPoints = searchParams.get('includeUserPoints') === 'true';

    if (includeUserPoints) {
      const challengeWithUserPoints = getSkillUpChallengeWithUserPoints(challengeId);
      if (!challengeWithUserPoints) {
        return NextResponse.json(
          { error: 'Challenge not found' },
          { status: 404 }
        );
      }
      return NextResponse.json(challengeWithUserPoints);
    }

    const challenge = getSkillUpChallengeById(challengeId);
    if (!challenge) {
      return NextResponse.json(
        { error: 'Challenge not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(challenge);
  } catch (error) {
    console.error('Error fetching challenge:', error);
    return NextResponse.json(
      { error: 'Failed to fetch challenge' },
      { status: 500 }
    );
  }
}

