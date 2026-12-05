import { Injectable } from '@angular/core';

export type UserRole = 'employee' | 'support' | 'manager';

@Injectable({
  providedIn: 'root',
})
export class UserRoleService {
  currentRole: UserRole = 'employee'; 

  setRole(role: UserRole): void {
    this.currentRole = role;
  }
}
