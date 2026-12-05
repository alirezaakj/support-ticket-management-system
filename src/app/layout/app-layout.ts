import { Component } from "@angular/core";
import { RouterLink , RouterOutlet } from "@angular/router";
import { inject } from "@angular/core";
import { UserRoleService, UserRole } from "../features/auth/services/user-role-service";

@Component ({
    selector: "app-layout",
    standalone: true,
    imports: [RouterLink,RouterOutlet],
    templateUrl: "./app-layout.html",
    styleUrl: "./app-layout.css",

})
export class AppLayout {

    userRoleService = inject(UserRoleService);
    changeRole(event: Event): void {
        const selectedRole = (event.target as HTMLSelectElement).value as UserRole;
  this.userRoleService.setRole(selectedRole);
    }
}