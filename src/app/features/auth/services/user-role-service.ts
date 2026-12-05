import { Injectable } from "@angular/core";

export type UserRole = "employee" | "support" | "manager";

export interface AppUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
}

export type NewAppUser = Omit<AppUser, "id">;

const DEMO_USERS: AppUser[] = [
  { id: "manager-1", fullName: "آرمان وزیری", email: "manager@example.com", role: "manager" },
  { id: "support-1", fullName: "تارا مهران", email: "support@example.com", role: "support" },
  { id: "support-2", fullName: "آوا شریعتی", email: "agent@example.com", role: "support" },
  { id: "employee-1", fullName: "سارا غلامی", email: "sara@example.com", role: "employee" },
  { id: "employee-2", fullName: "علی محمدی", email: "ali@example.com", role: "employee" },
  { id: "employee-3", fullName: "مینا کریمی", email: "mina@example.com", role: "employee" },
  { id: "employee-4", fullName: "نگار حسینی", email: "negar@example.com", role: "employee" },
  { id: "employee-5", fullName: "امیر صادقی", email: "amir@example.com", role: "employee" },
];
const DEMO_PASSWORDS: Record<string, string> = {
  "manager@example.com": "Manager123",
  "support@example.com": "Support123",
  "agent@example.com": "Agent123",
  "sara@example.com": "Employee123",
  "ali@example.com": "Employee123",
  "mina@example.com": "Employee123",
  "negar@example.com": "Employee123",
  "amir@example.com": "Employee123",
};
const NEW_USER_PASSWORD = "Welcome123!";

@Injectable({ providedIn: "root" })
export class UserRoleService {
  private readonly usersStorageKey = "support-desk-users";
  private readonly sessionStorageKey = "support-desk-current-user";

  users: AppUser[] = this.readUsers();
  currentUser: AppUser | null = this.readCurrentUser();

  get currentRole(): UserRole | null {
    return this.currentUser?.role ?? null;
  }

  get supportAgents(): AppUser[] {
    return this.users.filter(user => user.role === "support");
  }

  login(email: string, password: string): boolean {
    const user = this.users.find(item =>
      item.email.toLowerCase() === email.trim().toLowerCase() &&
      (DEMO_PASSWORDS[item.email.toLowerCase()] === password || (item.id.startsWith("user-") && password === NEW_USER_PASSWORD)),
    );

    if (!user) {
      return false;
    }

    this.currentUser = user;
    this.persistCurrentUser();
    return true;
  }

  logout(): void {
    this.currentUser = null;
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(this.sessionStorageKey);
    }
  }

  addUser(input: NewAppUser): AppUser {
    const user: AppUser = { ...input, id: `user-${Date.now()}` };
    this.users = [...this.users, user];
    this.persistUsers();
    return user;
  }

  get initialPasswordForNewUsers(): string {
    return NEW_USER_PASSWORD;
  }

  deleteUser(id: string): void {
    this.users = this.users.filter(user => user.id !== id);
    this.persistUsers();
  }

  getUserById(id: string | null | undefined): AppUser | undefined {
    return this.users.find(user => user.id === id);
  }

  private readUsers(): AppUser[] {
    if (typeof localStorage === "undefined") {
      return [...DEMO_USERS];
    }

    const stored = localStorage.getItem(this.usersStorageKey);
    if (!stored) {
      localStorage.setItem(this.usersStorageKey, JSON.stringify(DEMO_USERS));
      return [...DEMO_USERS];
    }

    try {
      return JSON.parse(stored) as AppUser[];
    } catch {
      localStorage.setItem(this.usersStorageKey, JSON.stringify(DEMO_USERS));
      return [...DEMO_USERS];
    }
  }

  private readCurrentUser(): AppUser | null {
    if (typeof localStorage === "undefined") {
      return null;
    }

    const storedId = localStorage.getItem(this.sessionStorageKey);
    return this.users.find(user => user.id === storedId) ?? null;
  }

  private persistUsers(): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.usersStorageKey, JSON.stringify(this.users));
    }
  }

  private persistCurrentUser(): void {
    if (typeof localStorage !== "undefined" && this.currentUser) {
      localStorage.setItem(this.sessionStorageKey, this.currentUser.id);
    }
  }
}
