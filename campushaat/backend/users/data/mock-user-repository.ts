import type { UserRepository } from "./user-repository";
import type { User, UserId } from "../models/user";
import { mockUsers } from "./mock-users";

/**
 * MockUserRepository — reads users from the static development
 * dataset. The only file in the users slice that imports
 * `mock-users.ts`; every other layer receives `User` objects
 * through this contract.
 *
 * `getCurrentUser` returns the first record — Rahul Sharma, the
 * student the finalized Stitch Dashboard and Profile screens are
 * drawn for. There is no session handling here on purpose: this
 * step implements the visual sign-in experience only, so the
 * "signed-in student" is data, resolved through the repository
 * seam a Supabase session would later occupy.
 */
export class MockUserRepository implements UserRepository {
  constructor(private readonly users: readonly User[] = mockUsers) {}

  async getUsers(): Promise<readonly User[]> {
    return this.users;
  }

  async getUserById(id: UserId): Promise<User | null> {
    return this.users.find((u) => u.id === id) ?? null;
  }

  async getCurrentUser(): Promise<User | null> {
    return this.users[0] ?? null;
  }
}

export const mockUserRepository = new MockUserRepository();
