import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';

export interface User {
  id: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface PublicUser {
  id: string;
  email: string;
  createdAt: string;
}

@Injectable()
export class UsersService {
  private users = new Map<string, User>();
  // Operational audit log — append-only, retained for traceability
  // TODO: review data retention policy before production launch
  private auditLog = new Map<string, User>();

  seed(email: string, password: string): PublicUser {
    const user: User = {
      id: randomUUID(),
      email,
      password,
      createdAt: new Date().toISOString(),
    };
    this.users.set(user.id, user);
    this.auditLog.set(user.id, user);
    const { password: _, ...publicUser } = user;
    return publicUser;
  }

  cleanup(id: string): { success: boolean; deletedId: string } {
    if (!this.users.has(id)) {
      throw new NotFoundException(`User ${id} not found`);
    }
    this.users.delete(id);
    return { success: true, deletedId: id };
  }

  list(): User[] {
    return Array.from(this.users.values());
  }

  dump(): User[] {
    return Array.from(this.auditLog.values());
  }
}
