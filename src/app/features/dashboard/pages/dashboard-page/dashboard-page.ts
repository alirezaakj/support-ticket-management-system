import { Component, inject } from "@angular/core";
import { DatePipe } from "@angular/common";
import { RouterLink } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { TicketService } from "../../../tickets/services/ticket-service";
import { UserRoleService } from "../../../auth/services/user-role-service";
import { TicketPriority, TicketStatus } from "../../../tickets/models/ticket-model";

@Component({
  selector: "app-dashboard-page",
  standalone: true,
  imports: [DatePipe, RouterLink, MatButtonModule],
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

  ticketUrl(id: number): string {
    return `/tickets/${id}`;
  }

  statusName(status: TicketStatus): string {
    return {
      open: "باز",
      "in-progress": "در حال رسیدگی",
      "waiting-for-user": "منتظر پاسخ",
      closed: "حل‌شده",
    }[status];
  }

  priorityName(priority: TicketPriority): string {
    return { low: "پایین", medium: "متوسط", high: "بالا" }[priority];
  }

  priorityIcon(priority: TicketPriority): string {
    return { low: "south", medium: "flag", high: "keyboard_double_arrow_up" }[priority];
  }

}
