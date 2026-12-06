import { DOCUMENT } from "@angular/common";
import { Component, DoCheck, inject, OnDestroy, Renderer2 } from "@angular/core";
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
export class AppLayout implements DoCheck, OnDestroy {
  readonly userRoleService = inject(UserRoleService);
  private readonly router = inject(Router);
  private readonly renderer = inject(Renderer2);
  private readonly document = inject(DOCUMENT);

  constructor() {
    this.renderer.setAttribute(this.document.body, "data-role", this.userRoleService.currentRole ?? "employee");
  }

  ngDoCheck(): void {
    const role = this.userRoleService.currentRole ?? "employee";
    if (this.document.body.getAttribute("data-role") !== role) {
      this.renderer.setAttribute(this.document.body, "data-role", role);
    }
  }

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

  ngOnDestroy(): void {
    this.renderer.removeAttribute(this.document.body, "data-role");
  }
}
