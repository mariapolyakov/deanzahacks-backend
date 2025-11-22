'use server';

import {
  getAllUserPoints,
  getUserPointsByUserId,
  getUserPointsByChallengeId,
  type UserPoints
} from '@/lib/data';

export async function getUserPoints(): Promise<UserPoints[]> {
  return getAllUserPoints();
}

export async function getUserPointsByUser(userId: number): Promise<UserPoints[]> {
  return getUserPointsByUserId(userId);
}

export async function getUserPointsByChallenge(challengeId: number): Promise<UserPoints[]> {
  return getUserPointsByChallengeId(challengeId);
}

