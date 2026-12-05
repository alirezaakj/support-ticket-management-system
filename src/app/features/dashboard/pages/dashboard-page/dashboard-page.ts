import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { TicketService } from "../../../tickets/services/ticket-service";
import { UserRoleService } from "../../../auth/services/user-role-service";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  imports: [RouterLink, MatButtonModule],
  templateUrl: "./dashboard-page.html",
  styleUrl: "./dashboard-page.css",
})
export class DashboardPage {
  readonly userService = inject(UserRoleService);
  private readonly ticketService = inject(TicketService);

  get tickets() {
    const user = this.userService.currentUser;
    const role = this.userService.currentRole;
    if (!user || !role) {
      return [];
    }
    return this.ticketService.getVisibleTickets(role, user.id);
  }

  get stats() {
    return this.ticketService.getStats(this.tickets);
  }

  get roleTitle(): string {
    switch (this.userService.currentRole) {
      case "manager": return "نمای کلی پشتیبانی";
      case "support": return "میز کار کارشناس";
      default: return "درخواست‌های من";
    }
  }

  get description(): string {
    switch (this.userService.currentRole) {
      case "manager": return "وضعیت درخواست‌ها و روند رسیدگی تیم را دنبال کنید.";
      case "support": return "درخواست‌های تخصیص‌یافته و آمادهٔ رسیدگی را مدیریت کنید.";
      default: return "درخواست‌های ثبت‌شده و وضعیت رسیدگی آن‌ها را دنبال کنید.";
    }
  }
}
