'use server';

import {
  getAllSkillUpChallenges,
  getSkillUpChallengeById,
  getSkillUpChallengeWithUserPoints,
  type SkillUpChallenge,
  type SkillUpChallengeWithUserPoints
} from '@/lib/data';

export async function getSkillUpChallenges(): Promise<SkillUpChallenge[]> {
  return getAllSkillUpChallenges();
}

export async function getSkillUpChallenge(id: number): Promise<SkillUpChallenge | undefined> {
  return getSkillUpChallengeById(id);
}

export async function getSkillUpChallengeWithUserPointsAction(
  challengeId: number
): Promise<SkillUpChallengeWithUserPoints | undefined> {
  return getSkillUpChallengeWithUserPoints(challengeId);
}

