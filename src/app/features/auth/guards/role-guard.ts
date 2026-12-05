import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { UserRole, UserRoleService } from "../services/user-role-service";

export const AuthGuard: CanActivateFn = (_route, state) => {
  const users = inject(UserRoleService);
  const router = inject(Router);
  return users.currentUser ? true : router.createUrlTree(["/login"], { queryParams: { returnUrl: state.url } });
};

export const EmployeeGuard: CanActivateFn = () => {
  const users = inject(UserRoleService);
  const router = inject(Router);
  return users.currentRole === "employee" ? true : router.createUrlTree(["/dashboard"]);
};

export const ManagerGuard: CanActivateFn = () => {
  const users = inject(UserRoleService);
  const router = inject(Router);
  return users.currentRole === "manager" ? true : router.createUrlTree(["/dashboard"]);
};

export const RoleGuard = (roles: UserRole[]): CanActivateFn => () => {
  const users = inject(UserRoleService);
  const router = inject(Router);
  return users.currentRole !== null && roles.includes(users.currentRole) ? true : router.createUrlTree(["/dashboard"]);
};
