import { Component, inject } from "@angular/core";
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { UserRoleService } from "../../features/auth/services/user-role-service";

@Component({
  selector: "app-layout",
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet, MatButtonModule],
  templateUrl: "./app-layout.html",
  styleUrl: "./app-layout.css",
})
export class AppLayout {
  readonly userRoleService = inject(UserRoleService);
  private readonly router = inject(Router);

  get roleLabel(): string {
    switch (this.userRoleService.currentRole) {
      case "manager": return "مدیر پشتیبانی";
      case "support": return "کارشناس پشتیبانی";
      default: return "کارمند";
    }
  }

  logout(): void {
    this.userRoleService.logout();
    this.router.navigateByUrl("/login");
  }
}
