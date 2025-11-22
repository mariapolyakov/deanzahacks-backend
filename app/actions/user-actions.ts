'use server';

import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  getUserWithPoints,
  getAllUsersWithPoints,
  getTotalPointsForUser,
  type User,
  type UserWithPoints
} from '@/lib/data';

export async function getUsers(): Promise<User[]> {
  return getAllUsers();
}

export async function getUser(id: number): Promise<User | undefined> {
  return getUserById(id);
}

export async function getUserByEmailAction(email: string): Promise<User | undefined> {
  return getUserByEmail(email);
}

export async function getUserWithPointsAction(userId: number): Promise<UserWithPoints | undefined> {
  return getUserWithPoints(userId);
}

export async function getUsersWithPoints(): Promise<UserWithPoints[]> {
  return getAllUsersWithPoints();
}

export async function getUserTotalPoints(userId: number): Promise<number> {
  return getTotalPointsForUser(userId);
}

