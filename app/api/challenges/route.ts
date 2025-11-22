import { NextResponse } from 'next/server';
import { getAllSkillUpChallenges, getSkillUpChallengeWithUserPoints } from '@/lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const includeUserPoints = searchParams.get('includeUserPoints') === 'true';

    if (includeUserPoints) {
      const challenges = getAllSkillUpChallenges();
      const challengesWithUserPoints = challenges.map(challenge =>
        getSkillUpChallengeWithUserPoints(challenge.id)
      ).filter(Boolean);
      return NextResponse.json(challengesWithUserPoints);
    }

    const challenges = getAllSkillUpChallenges();
    return NextResponse.json(challenges);
  } catch (error) {
    console.error('Error fetching challenges:', error);
    return NextResponse.json(
      { error: 'Failed to fetch challenges' },
      { status: 500 }
    );
  }
}

