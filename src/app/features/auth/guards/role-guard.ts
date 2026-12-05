import { inject } from "@angular/core";
import { CanActivateFn} from "@angular/router";
import { UserRoleService } from "../services/user-role-service";
import { Router } from "@angular/router";

export const ManagerGuard: CanActivateFn = () => {

  const userRoleService = inject(UserRoleService);
  const router = inject(Router);

  if (userRoleService.currentRole === "manager") {
    return true;
  }

  return router.createUrlTree(["/tickets"]);
};

export const EmployeeGuard: CanActivateFn = () => {

  const userRoleService = inject(UserRoleService);
  const router = inject(Router);

  if (userRoleService.currentRole === "employee") {
    return true;
  }

  return router.createUrlTree(["/tickets"]);
};