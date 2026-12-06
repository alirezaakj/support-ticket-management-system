import { DatePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { UserRoleService } from "../../../auth/services/user-role-service";
import { Ticket, TicketPriority, TicketStatus } from "../../models/ticket-model";
import { TicketService } from "../../services/ticket-service";

type StatusFilter = "all" | TicketStatus;
type AssignmentFilter = "all" | "mine" | "assigned" | "unassigned";

@Component({
  selector: "app-tickets-page",
  standalone: true,
  imports: [DatePipe, RouterLink, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule],
  templateUrl: "./tickets-page.html",
  styleUrl: "./tickets-page.css",
})
export class TicketsPage {
  readonly userRoleService = inject(UserRoleService);
  private readonly ticketService = inject(TicketService);
  private readonly filterStorageKey = "support-desk-ticket-filters";
  statusFilter: StatusFilter = "all";
  priorityFilter: "all" | TicketPriority = "all";
  assignmentFilter: AssignmentFilter = "all";
  search = "";

  constructor() {
    if (typeof localStorage !== "undefined") {
      try {
        const filters = JSON.parse(localStorage.getItem(this.filterStorageKey) ?? "{}") as { status?: StatusFilter; priority?: "all" | TicketPriority; assignment?: AssignmentFilter; search?: string };
        this.statusFilter = filters.status ?? "all";
        this.priorityFilter = filters.priority ?? "all";
        this.assignmentFilter = filters.assignment ?? "all";
        this.search = filters.search ?? "";
      } catch {
        this.saveFilters();
      }
    }
  }

  get tickets(): Ticket[] {
    const user = this.userRoleService.currentUser;
    const role = this.userRoleService.currentRole;
    return user && role ? this.ticketService.getVisibleTickets(role, user.id) : [];
  }

  get filteredTickets(): Ticket[] {
    const query = this.search.trim().toLowerCase();
    return this.tickets.filter(ticket => {
      const matchesStatus = this.statusFilter === "all" || ticket.status === this.statusFilter;
      const matchesPriority = this.priorityFilter === "all" || ticket.priority === this.priorityFilter;
      const currentUserId = this.userRoleService.currentUser?.id;
      const matchesAssignment = this.assignmentFilter === "all" ||
        (this.assignmentFilter === "mine" && ticket.assignedToUserId === currentUserId) ||
        (this.assignmentFilter === "assigned" && ticket.assignedToUserId !== null) ||
        (this.assignmentFilter === "unassigned" && ticket.assignedToUserId === null);
      const matchesText = !query || `${ticket.title} ${ticket.description} ${ticket.requesterName}`.toLowerCase().includes(query);
      return matchesStatus && matchesPriority && matchesAssignment && matchesText;
    });
  }

  get pageTitle(): string {
    return this.userRoleService.currentRole === "employee" ? "درخواست‌های من" : "فهرست درخواست‌ها";
  }

  get statusOptions(): { value: StatusFilter; label: string }[] {
    return [
      { value: "all", label: "همه" },
      { value: "open", label: "باز" },
      { value: "in-progress", label: "در حال رسیدگی" },
      { value: "waiting-for-user", label: "منتظر پاسخ" },
      { value: "closed", label: "حل‌شده" },
    ];
  }

  statusCount(status: StatusFilter): number {
    return status === "all" ? this.tickets.length : this.tickets.filter(ticket => ticket.status === status).length;
  }

  ticketUrl(id: number): string {
    return `/tickets/${id}`;
  }

  statusLabel(status: TicketStatus): string {
    return { open: "باز", "in-progress": "در حال رسیدگی", "waiting-for-user": "منتظر پاسخ کارمند", closed: "حل‌شده" }[status];
  }

  priorityLabel(priority: TicketPriority): string {
    return { low: "پایین", medium: "متوسط", high: "بالا" }[priority];
  }

  priorityIcon(priority: TicketPriority): string {
    return { low: "south", medium: "flag", high: "keyboard_double_arrow_up" }[priority];
  }

  statusClass(status: TicketStatus): string {
    return `status-${status}`;
  }

  assignedName(ticket: Ticket): string {
    return this.userRoleService.getUserById(ticket.assignedToUserId)?.fullName ?? "تخصیص‌نیافته";
  }

  setStatusFilter(value: StatusFilter): void {
    this.statusFilter = value;
    this.saveFilters();
  }

  setPriorityFilter(value: "all" | TicketPriority): void {
    this.priorityFilter = value;
    this.saveFilters();
  }

  setAssignmentFilter(value: AssignmentFilter): void {
    this.assignmentFilter = value;
    this.saveFilters();
  }

  setSearch(value: string): void {
    this.search = value;
    this.saveFilters();
  }

  private saveFilters(): void {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(this.filterStorageKey, JSON.stringify({ status: this.statusFilter, priority: this.priorityFilter, assignment: this.assignmentFilter, search: this.search }));
    }
  }
}
