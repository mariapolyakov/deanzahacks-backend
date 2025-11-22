import data from './data.json';

// Type definitions based on Prisma schema
export interface User {
  id: number;
  email: string;
  name: string | null;
  password: string;
  createdAt: string;
  updatedAt: string;
}

export interface SkillUpChallenge {
  id: number;
  title: string;
  description: string | null;
  points: number;
  createdAt: string;
  updatedAt: string;
}

export interface UserPoints {
  id: number;
  userId: number;
  skillUpChallengeId: number;
  pointsEarned: number;
  earnedAt: string;
}

export interface UserWithPoints extends User {
  points: (UserPoints & {
    skillUpChallenge: SkillUpChallenge;
  })[];
}

export interface SkillUpChallengeWithUserPoints extends SkillUpChallenge {
  userPoints: UserPoints[];
}

// Data access functions
export function getAllUsers(): User[] {
  return data.users;
}

export function getUserById(id: number): User | undefined {
  return data.users.find(user => user.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  return data.users.find(user => user.email === email);
}

export function getUserWithPoints(userId: number): UserWithPoints | undefined {
  const user = getUserById(userId);
  if (!user) return undefined;

  const userPoints = data.userPoints
    .filter(up => up.userId === userId)
    .map(up => ({
      ...up,
      skillUpChallenge: data.skillUpChallenges.find(
        challenge => challenge.id === up.skillUpChallengeId
      )!
    }));

  return {
    ...user,
    points: userPoints
  };
}

export function getAllUsersWithPoints(): UserWithPoints[] {
  return data.users.map(user => getUserWithPoints(user.id)!);
}

export function getAllSkillUpChallenges(): SkillUpChallenge[] {
  return data.skillUpChallenges;
}

export function getSkillUpChallengeById(id: number): SkillUpChallenge | undefined {
  return data.skillUpChallenges.find(challenge => challenge.id === id);
}

export function getSkillUpChallengeWithUserPoints(
  challengeId: number
): SkillUpChallengeWithUserPoints | undefined {
  const challenge = getSkillUpChallengeById(challengeId);
  if (!challenge) return undefined;

  const userPoints = data.userPoints.filter(
    up => up.skillUpChallengeId === challengeId
  );

  return {
    ...challenge,
    userPoints
  };
}

export function getAllUserPoints(): UserPoints[] {
  return data.userPoints;
}

export function getUserPointsByUserId(userId: number): UserPoints[] {
  return data.userPoints.filter(up => up.userId === userId);
}

export function getUserPointsByChallengeId(challengeId: number): UserPoints[] {
  return data.userPoints.filter(up => up.skillUpChallengeId === challengeId);
}

export function getTotalPointsForUser(userId: number): number {
  return getUserPointsByUserId(userId).reduce(
    (total, up) => total + up.pointsEarned,
    0
  );
}

