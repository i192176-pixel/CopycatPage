import { type User, type InsertUser, type LeadRequest, type InsertLeadRequest } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createLeadRequest(request: InsertLeadRequest): Promise<LeadRequest>;
  getLeadRequests(): Promise<LeadRequest[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private leadRequests: Map<string, LeadRequest>;

  constructor() {
    this.users = new Map();
    this.leadRequests = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createLeadRequest(insertRequest: InsertLeadRequest): Promise<LeadRequest> {
    const id = randomUUID();
    const leadRequest: LeadRequest = { 
      ...insertRequest, 
      id,
      createdAt: new Date(),
    };
    this.leadRequests.set(id, leadRequest);
    return leadRequest;
  }

  async getLeadRequests(): Promise<LeadRequest[]> {
    return Array.from(this.leadRequests.values()).sort(
      (a, b) => (b.createdAt?.getTime() || 0) - (a.createdAt?.getTime() || 0)
    );
  }
}

export const storage = new MemStorage();
